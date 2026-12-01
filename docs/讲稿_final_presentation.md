# 期末汇报讲稿（英文，每人约 3 分钟）

更新 2026-11-30 深夜。对应 `slides/Group5_Final_Presentation.pptx`（13 页正文 + 7 页附录，按 Presentation Guidelines 的 9 个 section）。每页备注开头 "SCRIPT:" 是同一段讲稿，后面是事实和数据来源。

**时间**：18 分钟五人平分，每人 3.6 分钟。讲稿按每分钟约 130 个英文词写，目标 3 分钟左右、留 30 秒余量。排练计时，超过 3 分 20 秒就删句子，不要加快语速。18:00 老师叫停，说完当前句子进问答。

**怎么用**：不用背，记顺序和关键词；页面上的粗体词就是讲稿里的词。

| 讲 | 页 | 词数 | 估时 @130 wpm |
|---|---|---|---|
| A | 1–4 | 440 | 3.4 分钟 |
| B | 5–7 | 414 | 3.2 分钟 |
| C | 8–10 | 446 | 3.4 分钟 |
| D | 11–12 | 396 | 3.0 分钟 |
| E | 13 + Q&A | 381 | 2.9 分钟 |
| 合计 | | 2077 | 16.0 分钟（留 2.0 分钟余量） |

谁讲 A–E 定了以后把名字填到上表。

---

## Speaker A（第 1–4 页）

### 第 1 封面 + 团队（75 词）

Good afternoon, we are Group 5. Our project is about one decision in the New York City courts: at a person's first court appearance, does the judge set bail or send them to jail? How predictable is that decision, and how much do the borough and the judge add?

Our roles are on the slide. One repository, one branch each, every pull request reviewed by a teammate; every number here comes from our own code.

### 第 2 政策问题：Mr. Gru 与四步（187 词）

Let me start with a person. Mr. Gru is not real; he is a composite built from common values in our data. Arrested in Queens, thirty years old, charged with weapon possession, a class C violent felony. No prior record, no open case. Tomorrow he stands in front of a judge, and his public defender, Maya, wants to know tonight: will the judge set bail? Over seventeen hundred real 2024 cases look like him; about half had bail set. That decision is what we predict.

What happens to him. Step one: after an arrest the police must bring you to court without unnecessary delay; in New York City, within twenty-four hours. Step two, the arraignment: the judge picks one of four options: release, release with conditions, bail, or remand, which means jail. Step three, the rule: since the 2020 reform, bail or jail is only allowed for a list of qualifying offenses. Mr. Gru's charge is on the list, so the judge has a real choice. Step four, the stakes: on New York City data, pretrial detention raises felony convictions by thirteen points. We predict step two.

### 第 3 谁会用 + 研究问题（82 词）

Who would use such a prediction? Not the judge; a judge does not need a forecast of their own decision. The users are outside it. Before the decision, the defense: what does this court usually do with a case like this, what should I prepare tonight? After it, court oversight: do similar cases get similar outcomes across boroughs and judges? So our question: how predictable is the decision from the case alone, and how much do the borough and the judge add?

### 第 4 文献（96 词）

Three studies frame our work. Leslie and Pope, on about a million New York City cases, showed what detention costs: thirteen points more conviction. Kleinberg and coauthors studied New York City before the reform; they predicted failure to appear and the judges' release decisions. Arnold, Dobbie and Yang, in Miami and Philadelphia with random judge assignment, found bias against Black defendants. All three use pre-2019 data and ask what detention does. We use the years after the reform and ask how the decision is made: how consistent, how fair. Xinhui will take you through the data.

## Speaker B（第 5–7 页）

### 第 5 数据（155 词）

Thank you. Our data is the New York court system's public Pretrial Release Data for the five boroughs. One row is one person at one arraignment: about four hundred and fifty thousand cases, 2021 to 2024. We split by year, not at random: 2021 and 2022 to train, 2023 to choose the model, 2024 to test, once. We predict whether the judge set bail or remanded: about thirteen percent of cases.

The model sees three nested sets of inputs. First the case: the charge, the criminal record, pending cases, probation or parole status, how the person was arrested, and age. Then the borough. Then an anonymous judge code. What it never sees: race, ethnicity and gender, which we use only afterwards to audit the errors. And nothing decided at or after the arraignment, such as the bail amount, because that would leak the answer. Only what is known when the judge looks at the file.

### 第 6 EDA：一表一图（102 词）

A first look at the training years. Felony charge, no prior violent felony: bail or remand in thirty-three percent of cases. With a prior violent felony: fifty-one. Misdemeanors: two and five percent. Charge and record alone move the rate from two percent to over fifty. These are the strongest signals in the data.

Now the judges. Each bar is one anonymous judge with at least a hundred cases. On felonies, judges range from twenty-nine to forty-seven percent; on misdemeanors, from one to five. Same severity, a twenty-point spread. Is that the cases, or the judge? That is what the model is for.

### 第 7 ML pipeline（157 词）

Our pipeline, left to right: raw files, sample rules, three feature sets. We tuned five models plus a rule baseline that uses only the charge class and the violent-felony flag, with grid search and five-fold cross-validation on the training years. We chose the model on 2023, froze everything, refit on 2021 to 2023, and scored 2024 exactly once. The metric is ROC-AUC, because only thirteen percent of cases are positive: a model that always says release is eighty-seven percent accurate and useless.

Three guards against leakage. One: preprocessing is refit inside every fold, so held-out data never touches a fit. Two: judge codes come from the fitting years only; a judge who appears later is coded as unseen, which is twenty-eight percent of 2024. Three: 2024 was scored once from a frozen specification, and a run log blocks any second run. Every score in this deck says which year it comes from. Shuyi will show the results.

## Speaker C（第 8–10 页）

### 第 8 模型比较 + 增量（150 词）

Thank you. Five models and the rule, all with the full feature set. The rule alone reaches an AUC of 0.85 on 2023. Every model beats it. Logistic regression, LASSO, the tree and the random forest all land around 0.92 on 2023. XGBoost is best on the training folds and best on 2023, at 0.935, so we chose it. On the 2024 test it scored 0.937, the same as on 2023: no drop on an unseen year.

What do the borough and the judge add? With the case alone, the 2024 AUC is 0.930. Adding the borough gives 0.934, adding the judge gives 0.937. Those gains are real, the confidence intervals exclude zero, but they are small. The interesting part is where they come from. Within violent felonies, where the judge actually has discretion, the gain is 0.023, three times larger. The courtroom matters most where the judge really decides.

### 第 9 模型学到了什么（123 词）

What has the model learned? Mostly the law. For misdemeanors bail is rarely even allowed, so the felony-or-not line does most of the work, and the headline 0.94 is largely that. Inside felonies the AUC is 0.86; inside violent felonies, 0.83. But even there, where the judge really decides, the case alone still ranks well, at 0.81. The order is: first the law's eligibility line, then the record, then the judge.

Permutation importance on the 2024 test: shuffle one group of inputs and see how much the AUC drops. The charge dominates, at 0.28. Record and pending cases come second, at 0.09. Everything else is small, including the judge code. One caution: this describes what the model uses, not what causes the decision.

### 第 10 Mr. Gru：改案情、换法庭（173 词）

Back to Mr. Gru. For his file as filed, the case-only model says fifty-eight percent. Now we change one thing at a time. Add one prior misdemeanor: seventy-one percent, twelve points more. Add one pending case: seventy-eight. Both: eighty-four. If he had been given an appearance ticket instead of a custody arrest, twelve percent. So the file itself already tells Maya: prepare for bail.

Now keep the file and change the courtroom, with the full model. Queens, with a judge the model has not seen: sixty-three percent. Manhattan sixty-two, Brooklyn fifty-seven, the Bronx sixty. The borough moves the odds by a few points. But across the judges within Queens, the same file ranges from thirty-five to ninety percent. You may ask how that squares with the judge adding only 0.003 to the AUC. On average the judge effect is small because most cases are misdemeanors, where judges agree. In felony cases like this one, it is large. For Maya: prepare. For oversight: that spread is what to review. Yixuan will look at fairness.

## Speaker D（第 11–12 页）

### 第 11 分种族误差 + 差距来源（264 词）

Thank you. Race is not an input to the model, but we audit the errors by race, following the disparity analysis from class: define the groups, compute each group's rates, compare, find the source, consider an adjustment. This is the 2024 test at one common threshold. The flag rate is how often the model says bail: fourteen percent for Black defendants, ten for White. The false alarm rate, released by the judge but flagged by the model, is six percent for Black defendants and four point two for White. The miss rate goes the other way: forty-three percent of White bail cases missed, versus thirty-three of Black. Precision is equal. So: more false alarms for Black defendants, more misses for White. Which error matters depends on the user: for the defense a miss means Maya is not warned; for oversight a false alarm is the harm.

Where does the gap come from? From the flag rate, the true positive rate and the false positive rate we can recover the judges' own bail rates in 2024, without reading the label. For Black defendants it is 13.2 percent, for White 10.7: a ratio of 1.24. But the model flags Black defendants 1.44 times as often. So the model widens the gap it learned from. We checked that this is not coming from the borough or judge inputs: the case-only model shows the same pattern. And there is a mathematical point: when base rates differ, equal precision and equal false alarm rates cannot both hold. The model's errors are unequal because the decisions it learned from were.

### 第 12 分组阈值（132 词）

Can we fix it? From class, three places to act: before, in, and after the model. Before: race is not an input, and the gap does not come from the borough or judge. In the model: reweighting or fairness constraints, which we list as next steps. After the model, which we tried: a group threshold. We chose a higher threshold for Black defendants on 2023 and applied it unchanged to 2024. False alarms drop to 3.8 percent and the true positive rate to 0.56, both now equal to the White group. The price: eleven points of recall, more cases where the defense is not warned. And group thresholds by race are legally contested in court. We show what is possible and what it costs. The choice is not ours. Yanqi will conclude.

## Speaker E（第 13 + Q&A 页）

### 第 13 结论 + 局限（381 词）

Thank you. Let me return to our two users. Maya, the night before: Mr. Gru's file points to bail, around sixty percent, so she lines up the bail fund and drafts a request for conditions. The court's research office, afterwards: for the same files, Queens runs four points above the model, the Bronx two below, and about half of the judges differ significantly from it. That is their review list, not a ranking of judges. Four findings. First, bail decisions mostly follow the case: AUC 0.93 on a year the model never saw, which fits a law that ties bail to the charge. Second, the borough and the judge add little on average, and more where the judge has discretion. Third, about one in three bail decisions is not anticipated from the file. That part is judgment, or facts the data does not hold, so this is a preparation and monitoring aid, not a decision tool. Fourth, the errors are unequal by race because the decisions were; they can be equalised, at a visible cost. For policy, that means two things. A defender can know what to prepare before the hearing. And a court can see, after the fact, where its own decisions depart from the file, and ask why.

Limitations. We predict the historical decision, not a right answer, so our errors are measured against judges. Judges are not randomly assigned, so the borough and judge effects are predictive, not causal. The bail law changed in 2022 and 2023, inside our window. Six criminal-record counts have an undocumented reference date; without them the AUC falls to 0.90, but the rankings do not change. And twenty-eight percent of 2024 cases have a judge the model never saw, which is the situation any real user would face. Next steps: confirm the record timing with the court's research division, try in-model fairness methods alongside the threshold, and look at bail amounts, affordability, and failure to appear, which is the stated purpose of the law.

Thank you. We are happy to take questions. The code, the frozen specification and every number are in the repository; the appendix has the model card, the responsible-AI checklist, the leakage check on the probation field, the sample flow, the calibration plot and the residuals by borough and judge.

---

## 交接句（已在各段最后一句里）

- A → B：“Xinhui will take you through the data.”
- B → C：“Shuyi will show the results.”
- C → D：“Yixuan will look at fairness.”
- D → E：“Yanqi will conclude.”

名字按最终分工改。

## 口头注意

- 第 4 页：Arnold, Dobbie & Yang 用的是迈阿密和费城，不是纽约；Kleinberg 预测的是 failure to appear 和法官决定。
- 第 10 页：有人会问"法官只加 0.003，怎么又能动 50 个点"——答案在讲稿里：平均小是因为大多数案子是轻罪、法官意见一致；重罪里差异大（第 9 页分层 AUC 就是证据）。
- 第 2 页 "1,745 real cases, 49%"：是 2024 测试跑完之后算的描述统计，测试前没看过 2024。
- 第 11 页页面只放标记率比 1.44 vs 法官 1.24；FPR 比 1.45 在备注里，别两个数混着说。

## 排练清单（12/1）

1. 每人单独计时一遍自己的段，记下秒数
2. 全组连起来走一遍，含翻页和交接，总时间 17 分钟以内
3. 每人准备 1–2 个自己段里最可能被问的问题（`docs/项目一页纸_给全组_2026-11-30.md` 第 9 节）
4. **Discussant 任务**：老师要求每组给另一组提第一个问题。指定一个人（建议 E 或 A）认真听被分配的那组，准备一个关于"谁用、怎么用"或"数据泄露/分数标注"的问题
5. 老师清单：每个分数都标了来源年份 ✔；两篇以上文献核实过 ✔；每个人能解释每个数字
