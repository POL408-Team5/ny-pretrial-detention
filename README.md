# Arraignment Bail and Remand Decisions in New York City

**Group 5** · Shuyi Niu, Xinhui Zong, Yanqi Wu, Yixuan Wen, Yiling Long

SE_POL 408 (Applied Data Science and Application in Social Policy), Northwestern University, Fall 2026 — Final Project

## Question

At arraignment, a New York City judge decides whether to release the defendant, set non-monetary conditions, set bail, or remand. **How predictable are decisions to set bail or remand from the case and the defendant's record, how much do the court and the judge add, and are the model's errors similar across racial groups?**

- **Decision maker and time:** the arraignment judge, usually within about 24 hours of arrest. Features are limited to information available at arraignment.
- **Outcome (`y_detain`):** bail set or remanded (1) vs. released on recognizance or non-monetary conditions (0). This is the judge's decision, not whether the person was actually held (many people post bail).
- **Scope:** the five NYC counties, arraignment years 2021–2024. We describe the predictability of historical decisions and differences across courts, judges and groups; we make no causal claims and do not evaluate the bail reform.

## Data

New York State Unified Court System, Division of Technology & Court Research, *Pretrial Release Data* (state-paid courts). Public, de-identified, one row per defendant-docket, one CSV per arraignment year. Download: https://www.nycourts.gov/division-technology-court-research/pretrial-release-data

The files are refreshed every six months and earlier cases are updated, so results correspond to a specific download. See [`data/README.md`](data/README.md) for files, download dates and processing decisions.

## Design

| Step | Choice |
|---|---|
| Sample | NYC counties; drop cases disposed at arraignment and unknown decisions; local-court dockets and felony youth complaints; nominal ($1) bail flagged; one docket per arrest cycle |
| Feature sets | `CASE` (charge, prior record, pending cases, supervision, age) ⊂ `CASE_COURT` (+ county) ⊂ `CASE_COURT_JUDGE` (+ anonymised judge) |
| Models | Logistic, LASSO logistic, decision tree, random forest, XGBoost; charge-only rule baseline |
| Split | Train 2021–2022 (cross-validated tuning) · validate 2023 (model selection) · test 2024 (run once) |
| Evaluation | ROC-AUC, average precision, Brier score, calibration; bootstrap intervals on the test year |
| Interpretation | Permutation importance and SHAP; calibration; error rates by race and a group-threshold what-if; borough/judge residuals against the case-only model (anonymised) |

Full plan (team working document, Chinese): [`docs/项目方案_v2.md`](docs/项目方案_v2.md).

## Results (2024 test, scored once on 2026-11-15)

| | AUC [95% CI] | AP | Brier |
|---|---|---|---|
| XGBoost, case + borough + judge (chosen on 2023) | 0.937 [0.935, 0.938] | 0.689 | 0.061 |
| Logistic regression, same inputs (comparison) | 0.925 | 0.657 | 0.064 |

- Case only 0.930; adding the borough +0.004, adding the judge +0.003. Within violent felonies the gain is +0.023.
- At the frozen threshold (0.351), 37% of bail/remand decisions are missed.
- Error rates by race: Black defendants are flagged 1.44 times as often as White defendants (judges' own bail rate: 1.24 times), with a false alarm rate of 6.0% vs 4.2% and equal precision. Logistic regression shows the same gap (1.46 times). A separate threshold for Black defendants (0.488, found on 2023) equalises the error rates but misses more bail cases; it is reported as a trade-off, not a recommendation.
- Borough and judge differences are measured against the case-only model and are predictive, not causal.

Frozen specification: `reports/bd07_frozen_spec.json`; run log: `reports/bd07_test_run_log.json`; freeze record: `docs/冻结记录_2026-11-16.md`.

## Final deliverables (due 12/4)

| Item | Where |
|---|---|
| Code and notebooks | `src/`, `notebooks/01–11`, `tests/`, `scripts/run_all.sh` |
| Final slides | `slides/Group5_NYCBail_FinalSlides.pdf` (PowerPoint: `slides/Group5_NYCBail_FinalSlides.pptx`) |
| Group AI Use Statement | `Group5_NYCBail_AIUseStatement.pdf` (one page); full log in `AI_Use_Statement.md` |
| Data notes and sample flow | `data/README.md`, `reports/sample_flow.csv` |

## Repository structure

```
ny-pretrial-detention/
├── data/
│   ├── raw/          # NYS for Web <year>.csv.gz (public data, tracked)
│   ├── processed/    # analytic.parquet, predictions (not tracked)
│   └── external/     # not used yet
├── docs/             # plan, task handoffs (docs/handoff/), UCS data dictionary and documentation
├── notebooks/        # numbered analysis notebooks
├── src/              # config, sample, features, build_dataset, models, evaluate, fairness, explain
├── reports/          # aggregate tables and figures only (tracked)
├── models/           # fitted models (not tracked)
├── slides/
├── AGENTS.md         # team conventions and instructions for AI assistants
├── CHANGELOG.md
└── AI_Use_Statement.md
```

## Packages

Python 3.11. Install with `pip install -r requirements.txt`: pandas, numpy, pyarrow, openpyxl, scikit-learn, xgboost, statsmodels, shap, matplotlib, seaborn, jupyterlab, ipykernel, pytest.

## Getting the data

The data are public and de-identified, so no access request is needed, and the repository contains no API keys, passwords or restricted data.

- The raw files we used are already in the repository: `data/raw/NYS for Web <year>.csv.gz` (2021–2024; downloaded 2026-11-06 and 11-07; checksums in `data/README.md`).
- To download them again: https://www.nycourts.gov/division-technology-court-research/pretrial-release-data (one CSV per arraignment year). The court system refreshes the files every six months and updates earlier cases, so a new download may differ slightly from ours.

## Order to run

Run from the repository root. `bash scripts/run_all.sh` does steps 1–4 in order (notebook 11 included). To run by hand:

| Step | What | Output |
|---|---|---|
| 1 | `python -m src.build_dataset` | `data/processed/analytic.parquet`, `reports/sample_flow.csv` |
| 2 | `python -m pytest -q tests/` | unit tests |
| 3 | `notebooks/01_build_sample.ipynb` | sample rules and checks |
|   | `notebooks/02_features.ipynb` | features, Table 1, missing data |
|   | `notebooks/03_court_judge.ipynb` | borough and judge EDA (training years) |
|   | `notebooks/04_eda.ipynb` | EDA report (training years) |
|   | `notebooks/05_models_baseline.ipynb` | logistic, LASSO, tree; rule baseline |
|   | `notebooks/06_models_ensemble.ipynb` | random forest, XGBoost |
|   | `notebooks/07_compare_test.ipynb` | model comparison on 2023 |
|   | `notebooks/08_fairness.ipynb` | thresholds, error rates by group, residuals on 2023 |
| 4 | `notebooks/09_shap.ipynb` | importance and SHAP on 2024 |
|   | `notebooks/10_test_fairness.ipynb` | error rates by race and residuals on 2024 |
|   | `notebooks/11_followups.ipynb` | follow-ups after the test: AUC within charge strata, composite case (Mr. Gru), logistic vs XGBoost by race |
| 5 (optional, slow) | `python -m src.followups --a109` | `supervision` dropped, refit on 2021–22 and scored on 2023 (appendix A3) |

The one-time 2024 test (`python -m src.final_test --run --confirm-freeze`) ran on 2026-11-15, and the code refuses a second run while `reports/bd07_test_run_log.json` exists. Notebooks 09–11 read its saved outputs (`data/processed/predictions_test.parquet`, `models/final/`), which are not in the repository because of their size. In a fresh clone, rebuild them by moving the run log aside and running the frozen specification again: `mv reports/bd07_test_run_log.json /tmp/ && python -m src.final_test --run --confirm-freeze`. This refits the frozen models (fixed random seeds) and rewrites the `reports/bd07_test_*` tables; `git diff reports/` shows any difference from our run. Notebooks 05–06 retrain every model and take the longest. `notebooks/00_quick_profile*.py` are early profiling scripts and are not needed.

## Team

| Role | Members |
|---|---|
| A — Data and features | Yiling Long, Xinhui Zong |
| B/D — Modeling framework, baseline models, evaluation | Shuyi Niu |
| C — Courts, judges and fairness | Yixuan Wen |
| E — Ensemble models, SHAP, EDA | Yanqi Wu |

## Status

- 2026-11-06: project started; quick profiling of the 2022 file.
- 2026-11-07: plan v2; data (2021–2025) and sample build; feature module and tests.
- 2026-11-08: baseline modeling framework and smoke test (validation AUC 0.92), county/judge EDA, proxy-variable draft merged; `scripts/run_all.sh` reproduces everything.
- 2026-11-09: training-year EDA report merged (`reports/e01_eda_report.md`); exploratory phase complete.
- 2026-11-13: baseline models merged (validation AUC 0.920–0.924); sample-rule sensitivity checks; legal background and literature verified (`docs/背景与文献核实.md`).
- 2026-11-15: random forest and XGBoost merged; five-model comparison on 2023; specification frozen and committed, then the 2024 test run once.
- 2026-11-19: disparity analysis by race in the Week 8 form, with the group-threshold what-if.
- 2026-11-30 – 12-02: follow-ups to the instructor's feedback (within-strata AUC, composite case scenario, supervision leakage check, logistic regression rates by race); final presentation 12/2–3.
- 2026-12-04: final submission (code, slides, repository, AI Use Statement).
