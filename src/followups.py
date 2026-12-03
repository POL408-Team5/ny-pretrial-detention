"""Follow-up analyses after the one-time 2024 test (A1-08 to A1-11).

Added after the instructor's feedback of 11/26. None of these re-runs the 2024 test or changes
a model or threshold: A1-08, A1-09 and A1-11 read the saved test predictions or the frozen final
models; A1-10 refits on the development years only (train 2021-22, score 2023).

    A1-08  a107_test_auc_within_strata.csv          test AUC within charge strata (slide 10)
    A1-09  a108_case_scenario_*.csv                 composite case "Mr. Gru": what-if, by borough,
                                                    by judge, matching real cases (slides 3 and 11)
    A1-10  a109_supervision_dropped_valid.csv       `supervision` dropped, validation year (appendix A3)
    A1-11  a110_test_rates_by_race_logit_vs_xgb.csv error rates by race, logistic vs XGBoost (slide 12)

Usage (from the repository root):
    python -m src.followups            # A1-08, A1-09, A1-11 (about a minute)
    python -m src.followups --a109     # A1-10 as well (refits logistic and XGBoost on 2021-22)

notebooks/11_followups.ipynb runs the same functions and shows the tables.
"""
from __future__ import annotations

import argparse
import json

import joblib
import numpy as np
import pandas as pd
from sklearn.metrics import roc_auc_score

from src import config, evaluate, explain, features, models
from src.fairness import disparity_rates

FINAL_MODELS = config.MODELS_DIR / "final"
SPEC_FILE = config.REPORTS / "bd07_frozen_spec.json"
MIN_JUDGE_CASES = 100          # judges shown by name code only with >= 100 test-year cases

# Composite case (not a real docket): Queens, age 30, criminal possession of a weapon (class C
# violent felony), no prior record, no pending case, not on probation or parole, custody arrest.
COMPOSITE = {
    "top_severity_at_arraign": "Felony",
    "top_charge_weight_at_arraign": "CF",
    "top_charge_at_arraign_violent_felony_ind": "Y",
    "top_arraign_attempt_indicator": None,          # -> "Not attempt" in features.get_X
    "arraign_charge_category": "Criminal Possession of a Weapon",
    "hate_crime_ind": "N",
    "arrest_type": "Custody",
    "case_type": "Docket",
    "prior_vfo_cnt": 0, "prior_nonvfo_cnt": 0, "prior_misd_cnt": 0,
    "pend_vfo": 0, "pend_nonvfo": 0, "pend_misd": 0,
    "supervision": 0,
    "dcjs_missing": 0,
    "dat_wo_ws_prior_to_arraign": "N",
    "age_at_arrest": 30,
    "county_name": "Queens",
    "judge_id_final": "unseen",
}
VARIANTS = {
    "Mr. R (no record, age 30, custody arrest)": {},
    "+ one prior misdemeanor": {"prior_misd_cnt": 1},
    "+ one pending non-violent case": {"pend_nonvfo": 1},
    "+ both": {"prior_misd_cnt": 1, "pend_nonvfo": 1},
    "same case, arrested by appearance ticket (DAT)": {"arrest_type": "DAT"},
    "same case, age 45": {"age_at_arrest": 45},
}
STRATA = {
    "All 2024 cases": lambda d: np.ones(len(d), bool),
    "Felonies": lambda d: d["top_severity_at_arraign"].eq("Felony").to_numpy(),
    "Violent felonies (VFO = Y)": lambda d: (d["top_severity_at_arraign"].eq("Felony")
                                             & d["top_charge_at_arraign_violent_felony_ind"].eq("Y")).to_numpy(),
    "Non-violent felonies": lambda d: (d["top_severity_at_arraign"].eq("Felony")
                                       & d["top_charge_at_arraign_violent_felony_ind"].eq("N")).to_numpy(),
    "Misdemeanors": lambda d: d["top_severity_at_arraign"].eq("Misdemeanor").to_numpy(),
}


def _test_predictions() -> pd.DataFrame:
    pred = pd.read_parquet(config.DATA_PROCESSED / "predictions_test.parquet")
    if not pred["split"].eq("test").all():
        raise ValueError("Expected the saved one-time test predictions.")
    return pred


def _final_model(feature_set: str, model: str = "xgb"):
    return joblib.load(FINAL_MODELS / f"{config.TARGET_Q1}_{feature_set}_{model}.joblib")


def _score(rows: list[dict], feature_set: str) -> np.ndarray:
    """Score hand-built rows with a frozen final model (judge codes as in the final refit)."""
    frame = pd.DataFrame(rows)
    frame["judge_id"] = frame["judge_id_final"]
    return _final_model(feature_set).predict_proba(features.get_X(frame, feature_set, final=True))[:, 1]


# ---------------------------------------------------------------------------
# A1-08 test AUC within strata
# ---------------------------------------------------------------------------

def auc_within_strata(feature_sets=("CASE", "CASE_COURT_JUDGE"), model: str = "xgb") -> pd.DataFrame:
    pred = _test_predictions()
    rows_meta = explain.scored_rows("test")[[config.ID_COL, "top_severity_at_arraign",
                                            "top_charge_at_arraign_violent_felony_ind"]]
    out = []
    for fs in feature_sets:
        part = pred[pred.model.eq(model) & pred.feature_set.eq(fs)].merge(
            rows_meta, on=config.ID_COL, how="left", validate="one_to_one")
        for name, mask_fn in STRATA.items():
            mask = mask_fn(part)
            y, p = part.loc[mask, "y_true"].to_numpy(int), part.loc[mask, "y_prob"].to_numpy(float)
            out.append({"feature_set": fs, "stratum": name, "n": int(mask.sum()),
                        "detention_rate": float(y.mean()), "auc": float(roc_auc_score(y, p))})
    table = pd.DataFrame(out)
    table.to_csv(config.REPORTS / "a107_test_auc_within_strata.csv", index=False)
    return table


# ---------------------------------------------------------------------------
# A1-09 composite case scenario
# ---------------------------------------------------------------------------

def case_scenario() -> dict[str, pd.DataFrame]:
    variants = pd.DataFrame({
        "variant": list(VARIANTS),
        "p_case_only": _score([{**COMPOSITE, **v} for v in VARIANTS.values()], "CASE").astype(float),
    })

    test = explain.scored_rows("test")
    judge = test[config.JUDGE_COL_FINAL].astype(str)
    coded = test[judge.str.startswith("J")]
    counts = coded.groupby(config.JUDGE_COL_FINAL, observed=True).size()
    judges = sorted(counts[counts >= MIN_JUDGE_CASES].index.astype(str))
    home = (coded.assign(j=coded[config.JUDGE_COL_FINAL].astype(str), c=coded["county_name"].astype(str))
            .groupby("j").c.agg(lambda s: s.value_counts().index[0]))
    by_judge = pd.DataFrame({"judge": judges, "county": [home[j] for j in judges]})
    by_judge["p"] = _score([{**COMPOSITE, "county_name": c, "judge_id_final": j}
                            for j, c in zip(by_judge.judge, by_judge.county)], "CASE_COURT_JUDGE")

    counties = config.NYC_COUNTIES
    base = float(variants.p_case_only.iloc[0])
    by_county = pd.DataFrame({
        "county": counties,
        "p_case_only": base,
        "p_case_court": _score([{**COMPOSITE, "county_name": c} for c in counties], "CASE_COURT").astype(float),
        "p_full_unseen_judge": _score([{**COMPOSITE, "county_name": c} for c in counties],
                                      "CASE_COURT_JUDGE").astype(float),
    })
    spread = by_judge.groupby("county").p.agg(judges="size", judge_min="min", judge_median="median",
                                               judge_max="max")
    by_county = by_county.join(spread, on="county")

    # Descriptive only: real 2024 cases with the same charge, no record, no pending case, not on
    # probation or parole, custody arrest (any borough and age). Computed after the test.
    counts = ["prior_vfo_cnt", "prior_nonvfo_cnt", "prior_misd_cnt", "pend_vfo", "pend_nonvfo", "pend_misd"]
    match = (test["top_charge_weight_at_arraign"].eq(COMPOSITE["top_charge_weight_at_arraign"])
             & test["top_charge_at_arraign_violent_felony_ind"].eq("Y")
             & test["arraign_charge_category"].eq(COMPOSITE["arraign_charge_category"])
             & test[counts].fillna(-1).eq(0).all(axis=1)
             & test["supervision"].eq(0) & test["arrest_type"].eq("Custody"))
    matching = pd.DataFrame({"description": ["2024 cases matching the composite (any borough, any age)"],
                             "n": [int(match.sum())],
                             "bail_or_remand_rate": [float(test.loc[match, config.TARGET_Q1].mean())]})

    tables = {"variants": variants, "by_county": by_county, "by_judge": by_judge, "matching": matching}
    for name, table in tables.items():
        table.to_csv(config.REPORTS / f"a108_case_scenario_{name}.csv", index=False)
    return tables


# ---------------------------------------------------------------------------
# A1-10 `supervision` dropped (validation year only)
# ---------------------------------------------------------------------------

def supervision_dropped(model_names=("logit", "xgb"), base_set: str = "CASE_COURT_JUDGE") -> pd.DataFrame:
    from src import models_ensemble
    from src.sensitivity import _extra_feature_sets, _load, _models_dir

    df = _load(config.ANALYTIC_FILE)                      # train + valid only; 2024 is never loaded
    reduced_name = f"{base_set}_NO_SUPERVISION"
    reduced = {reduced_name: [c for c in features.FEATURE_SETS[base_set] if c != "supervision"]}
    e02 = pd.read_csv(config.REPORTS / "e02_fit_diagnostics.csv").set_index(["model", "feature_set"])
    rows = []
    with _extra_feature_sets(reduced), _models_dir(config.ROOT / "models" / "sensitivity" / "supervision"):
        for name in model_names:
            if name == "xgb":
                estimator, _ = models_ensemble.ENSEMBLE_MODELS["xgb"]
                grid = {k: [v] for k, v in json.loads(e02.loc[("xgb", base_set), "best_params"]).items()}
                scale = False
            else:
                estimator, grid = models.BASELINE_MODELS[name]
                scale = name != "tree"
            for spec in [base_set, reduced_name]:
                print(f"supervision check / {name} / {spec}", flush=True)
                pred = models.fit_and_predict(df, name, estimator, grid, spec, scale=scale)
                valid = pred[pred["split"].eq("valid")]
                m = evaluate.metrics(valid["y_true"].to_numpy(), valid["y_prob"].to_numpy())
                rows.append({"model": name, "base_set": base_set,
                             "supervision": "dropped" if spec != base_set else "kept",
                             "n_features": len(features.ALL_SETS[spec]), **m,
                             "best_params": str(pred.attrs.get("best_params"))})
    table = pd.DataFrame(rows)
    table.to_csv(config.REPORTS / "a109_supervision_dropped_valid.csv", index=False)
    return table


# ---------------------------------------------------------------------------
# A1-11 error rates by race, logistic vs XGBoost
# ---------------------------------------------------------------------------

def rates_by_race_logit_vs_xgb(groups=("Black", "White"), feature_set: str = "CASE_COURT_JUDGE") -> pd.DataFrame:
    spec = json.loads(SPEC_FILE.read_text())
    cuts = {(s["model"], s["feature_set"]): s["threshold_2023"] for s in spec["specs"]}
    pred = _test_predictions().assign(split="scored")
    race = explain.scored_rows("test")[[config.ID_COL, "race"]]
    out = []
    for model in ("xgb", "logit"):
        part = pred[pred.model.eq(model) & pred.feature_set.eq(feature_set)]
        t = float(cuts[(model, feature_set)])
        rates = disparity_rates(part, race, "race", t, split="scored").set_index("group")
        for g in groups:
            r = rates.loc[g]
            out.append({"model": model, "feature_set": feature_set, "race": g, "n": int(r.n),
                        "threshold_2023": t, "base_rate": r.share_pos, "flag_rate": r.flag_rate,
                        "tpr": r.tpr, "fpr": r.fpr, "precision": r.precision})
    table = pd.DataFrame(out)
    table.to_csv(config.REPORTS / "a110_test_rates_by_race_logit_vs_xgb.csv", index=False)
    return table


def run(include_refit: bool = False) -> dict:
    results = {"a107": auc_within_strata(), "a108": case_scenario(), "a110": rates_by_race_logit_vs_xgb()}
    if include_refit:
        results["a109"] = supervision_dropped()
    print("Wrote reports/a107-a110 (a109 only with --a109).")
    return results


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--a109", action="store_true", help="also refit for the supervision check (slow)")
    run(include_refit=parser.parse_args().a109)
