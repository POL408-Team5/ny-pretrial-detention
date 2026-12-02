# 期末汇报讲稿（英文，每人约 3 分钟）

更新 2026-12-02（第 3 页按 Shuyi 修改版，第 11 页加了规则对照）。对应 `slides/Group5_Final_Presentation.pptx`（NU Slashes 模板，封面 + 13 页正文 + 7 页附录 = 21 页）。每页备注开头 "SCRIPT:" 是同一段讲稿，后面是事实和数据来源。

**顺序**：Shuyi → Xinhui → Yanqi → Yixuan → Yiling。按字数每人 2.8–3.2 分钟。

**时间**：18 分钟五人平分，每人 3.6 分钟。讲稿按每分钟约 130 个英文词写，留 30 秒余量。排练计时，超过 3 分 20 秒就删句子，不要加快语速。18:00 老师叫停，说完当前句子进问答。

**怎么用**：不用背，记顺序和关键词；页面上的粗体词就是讲稿里的词。

| 讲 | 页 | 词数 | 估时 @130 wpm |
|---|---|---|---|
| A · Shuyi | 1–4 | 397 | 3.1 分钟 |
| B · Xinhui | 5–7 | 467 | 3.6 分钟 |
| C · Yanqi | 8–10 | 418 | 3.2 分钟 |
| D · Yixuan | 11–12 | 455 | 3.5 分钟 |
| E · Yiling | 13–14 + Q&A | 499 | 3.8 分钟 |
| 合计 | | 2236 | 17.2 分钟（留 0.8 分钟余量） |

---

## Speaker A · Shuyi（第 1–4 页）

### 第 1 封面（49 词）

Good afternoon, we are Group 5. Our project is about one decision in the New York City courts: at a person's first court appearance, does the judge set bail or send them to jail? How predictable is that decision, and how much do the borough and the judge add?

### 第 2 团队与协作（54 词）

Our roles are on the slide. Each of us owned one stage of the pipeline. We worked in one repository, one branch each, and every pull request was reviewed by a teammate before it was merged. We used AI tools for coding and checking; every number you will see comes from our own code.

### 第 3 政策问题：Mr. Gru 与四步（202 词）

Let me start with a person. Mr. Gru is not real; he is a composite built from common values in our data. Arrested in Queens, thirty years old, charged with weapon possession, a class C violent felony. No prior record, no open case. Tomorrow he stands in front of a judge, and his public defender, Maya, wants to know tonight: will the judge set bail? Over seventeen hundred real 2024 cases look like him; about half had bail set. That decision is what we predict.

What happens to him. Step one: after a warrantless arrest, the police must bring you to court without unnecessary delay. In New York City, a delay beyond twenty-four hours is presumed unnecessary. Step two, the arraignment: the judge picks one of four options: release, release with conditions, bail, or remand, which means jail. Step three, the rule: since the 2020 reform, bail or jail is only allowed for a list of qualifying offenses. Mr. Gru's charge is on the list, so the judge has a real choice. Step four, the stakes: an earlier New York City study estimated that pretrial detention increased the likelihood of conviction by thirteen percentage points for felony defendants. We predict step two.

### 第 4 谁会用 + 研究问题（92 词）

Who would use such a prediction? Not the judge; a judge does not need a forecast of their own decision. The users are outside it. Before the decision, the defense: what does this court usually do with a case like this, what should I prepare tonight? After it, court oversight: do similar cases get similar outcomes across boroughs and judges? So our question: how predictable is the decision from the case alone, and how much do the borough and the judge add? Xinhui will take you through the literature and the data.

## Speaker B · Xinhui（第 5–7 页）

### 第 5 文献（112 词）

Thanks. Three studies shaped our project. The first you've already heard about: about a million New York City cases, where pretrial detention raised felony defendants' chance of conviction by thirteen points. The second is the closest to us: also New York City, but before the reform, and it found that judges' release decisions are quite predictable. The third, from Miami and Philadelphia, found bias against Black defendants; that's why we audit our errors by race later on.

But all three use data from before 2020, and they ask what detention does. We use the years after the reform, and ask how the decision gets made: how consistent it is, and how fair.

### 第 6 数据（137 词）

Our data is public: the New York court system's Pretrial Release Data, covering the five boroughs of New York City from 2021 to 2024. Each row is one person at one arraignment, about four hundred and fifty thousand cases in total. We predict one thing: did the judge set bail or remand, meaning jail. How the four years are split for training and testing, that's Yanqi's part.

The model sees three nested sets of inputs. First the case: the charge, the record, pending cases, probation or parole, arrest type, and age. Then the borough. Then the judge, as an anonymous code. And it never sees race, ethnicity or gender; those we only use afterwards, to audit the errors. And nothing decided at or after the arraignment, like the bail amount, because that would give away the answer.

### 第 7 EDA：一表一图（218 词）

Before any modeling, we explored the data, and only the training years, 2021 and 2022; the validation and test years stayed unseen.

We did three checks. First, the target and the inputs. Bail or remand happens in about thirteen percent of cases, so the data is imbalanced; that's why we use AUC later, not accuracy. Most fields are complete. The one percent of cases with no criminal-record match we keep and flag, rather than treating them as having no record.

Second, the strongest signals, in the table. A felony with no prior violent felony: thirty-three percent. With one: fifty-one. Misdemeanors: just two to five percent, because the law barely allows bail there. So the charge and the record alone take you from two percent to over fifty.

Third, the judges, in the charts. Each bar is one anonymous judge with at least a hundred cases. On felonies, most judges fall between twenty-nine and forty-seven percent: nearly a twenty-point spread, at the same severity. And we checked that this isn't just a caseload artifact: shuffling outcomes across judges a thousand times, with caseloads held fixed, produces only about half that spread.

So: is it the cases, or the judge? Raw rates can't tell us. That's what the model is for, and Yanqi will show you how we built it.

### 第 8 ML pipeline（126 词）

Thank you. Our pipeline, left to right: data, three nested feature sets, tune, choose, test once, audit. We tuned five models plus a rule baseline that uses only the charge class and the violent-felony flag, with grid search and five-fold cross-validation on the training years. We chose the model on 2023, froze everything, and scored 2024 exactly once. The metric is ROC-AUC: only thirteen percent of cases are positive, so a model that always says release is eighty-seven percent accurate and useless.

Three guards against leakage: preprocessing is refit inside every fold; judge codes come from the fitting years only, later judges are coded as unseen; and 2024 was scored once from a frozen specification. Every score in this deck says which year it comes from.

### 第 9 模型比较 + 增量（161 词）

Five models and the rule, all with the full feature set. The rule alone reaches an AUC of 0.85 on 2023. Every model beats it. Logistic regression, LASSO, the tree and the random forest all land around 0.92 on 2023. XGBoost is best on the training folds and best on 2023, at 0.935, so we chose it. On the 2024 test it scored 0.937, the same as on 2023: no drop on an unseen year. Logistic regression is close behind, at 0.925, and it is easier to explain.

What do the borough and the judge add? With the case alone, the 2024 AUC is 0.930. Adding the borough gives 0.934, adding the judge gives 0.937. Those gains are real, the confidence intervals exclude zero, but they are small. The interesting part is where they come from. Within violent felonies, where the judge actually has discretion, the gain is 0.023, three times larger. The courtroom matters most where the judge really decides.

### 第 10 模型学到了什么（131 词）

What has the model learned? Mostly the law. For misdemeanors bail is rarely even allowed, so the felony-or-not line does most of the work, and the headline 0.94 is largely that. Inside felonies the AUC is 0.86; inside violent felonies, 0.83. But even there, where the judge really decides, the case alone still ranks well, at 0.81. The order is: first the law's eligibility line, then the record, then the judge.

Permutation importance on the 2024 test: shuffle one group of inputs and see how much the AUC drops. The charge dominates, at 0.28. Record and pending cases come second, at 0.09. Everything else is small, including the judge code. One caution: this describes what the model uses, not what causes the decision. Yixuan will bring us back to Mr. Gru.

## Speaker D · Yixuan（第 11–12 页）

### 第 11 Mr. Gru：改案情、换法庭（208 词）

Thank you. Back to Mr. Gru. The grey bars are the charge-only rule: it gives every violent felony of his class the same score, sixty-one percent, whatever else is in the file. The orange bars are our model. For his file as filed, fifty-nine percent. Add one prior misdemeanor: seventy-one. Add one pending case: seventy-eight. Both: eighty-four. An appearance ticket instead of a custody arrest: twelve. The rule cannot tell these people apart; the model can. That is what the extra AUC buys: the file itself already tells Maya whether to prepare for bail.

Now keep the file and change the courtroom, with the full model. Queens, with a judge the model has not seen: sixty-three percent. Manhattan sixty-two, Brooklyn fifty-seven, the Bronx sixty. The borough moves the odds by a few points. But across the judges within Queens, the same file ranges from thirty-five to ninety percent. Staten Island has only five judges, so ignore that row. You may ask how this squares with the judge adding only 0.003 to the AUC. On average the judge effect is small because most cases are misdemeanors, where judges agree. In felony cases like this one, it is large. For Maya: prepare. For oversight: that spread is what to review.

### 第 12 分种族误差 + 差距来源（247 词）

Race is not an input to the model, but we audit the errors by race, following the disparity analysis from class: define the groups, compute each group's rates, compare, find the source, consider an adjustment. This is the 2024 test at one common threshold. The flag rate is how often the model says bail: fourteen percent for Black defendants, ten for White. The false alarm rate, released by the judge but flagged by the model, is six percent for Black defendants and four point two for White. The miss rate goes the other way: forty-three percent of White bail cases missed, versus thirty-three of Black. Precision is equal. So: more false alarms for Black defendants, more misses for White.

Where does the gap come from? In 2024 the judges set bail for 13.2 percent of Black defendants and 10.7 percent of White: 1.24 times as often. The model flags Black defendants 1.44 times as often. So the model widens the gap it learned from. It is not coming from the borough or judge inputs: the case-only model shows the same pattern. And when base rates differ, equal precision and equal false alarm rates cannot both hold. The model's errors are unequal because the decisions it learned from were. We also checked the simpler logistic model: it shows the same gap, flagging Black defendants 1.46 times as often. So the gap comes from the data, whichever model we use. Yiling will show what can be done about it.

## Speaker E · Yiling（第 13–14 + Q&A 页）

### 第 13 分组阈值（204 词）

As Yixuan showed, the model flags Black defendants more often, because it learned from past decisions. So how can we close that gap? From class, there are three places to act: before, in, and after the model.

Before the model: race is already not an input. And we checked that the gap does not come from the borough or the judge. In the model: reweighting or fairness constraints. That is our next step. After the model is what we tried: a different threshold for each group.

The threshold is the cut-off. Above it, the model says "bail". At the start, everyone uses the same cut-off, 0.351. But the model gives Black defendants higher scores on average, because of the past decisions. So we raised the cut-off for Black defendants to 0.488. Then false alarms drop from 6% to 3.8%. And recall goes to 0.56. Both now match the White group.

But this has a cost. Out of every thousand Black defendants, about 19 fewer people are wrongly flagged. But about 15 more people who did get bail are missed, so their lawyer is not warned. And setting different cut-offs by race is legally contested. So the court has to decide which error matters more.

### 第 14 结论 + 局限（288 词）

To conclude, let's go back to our two users.

First, Maya, the night before the hearing. Mr. Gru's file points to bail, about 60%. So tonight, she calls the bail fund.

Second, the court research office. For similar cases, Queens sets bail about 4 points more than we'd expect. The Bronx is about 2 points less. As for the judges, they show the same pattern. About half of them are clearly different from what their cases predict.

That could be because some judges get tougher cases, in ways our data can't see. But the office can check those judges first.

So, four main findings.

One. Bail decisions mostly follow the case. Our AUC is 0.93, on a year the model never saw. That makes sense, because the law ties bail to the charge.

Two. The borough and the judge only add a little on average. But they matter more in serious cases, where the judge has more choice.

Three. About one in three bail decisions can't be predicted from the file. That part is the judge's own call, or something our data doesn't have. So this tool is for preparing and monitoring. The decision stays with the judge.

Four. The errors are different by race, because the past decisions were.

We have two limits. First, our model learns from what judges did in the past. That may differ from what they should do. And the borough and judge results show us differences. They don't tell us why.

Second, the bail law changed in 2022 and 2023, during our data years.

Next, we'd like to try fairness methods inside the model. We also want to look at whether people come back to court. That's what the law really cares about.

Thank you. We're happy to take questions.

---

## 交接句（已在各段最后一句里）

- Shuyi → Xinhui：“Xinhui will take you through the literature and the data.”
- Xinhui → Yanqi：“Yanqi will show how we built it.”
- Yanqi → Yixuan：“Yixuan will bring us back to Mr. Gru.”
- Yixuan → Yiling：“Yiling will show what can be done about it.”

## 口头注意

- 第 3 页：Mr. Gru 开场一句 "a composite, not a real person"（讲稿里有）。"1,745 real cases, 49%" 是 2024 测试跑完之后算的描述统计，测试前没看过 2024。
- 第 5 页：Arnold, Dobbie & Yang 用的是迈阿密和费城，不是纽约；Kleinberg 预测的是 failure to appear 和法官决定。
- 第 11 页：灰色柱是只看指控的规则（C 级暴力重罪 61%，六行都一样），橙色是模型——这页说明了模型比规则多出来的 AUC 在现实里意味着什么。Staten Island 只有 5 个法官，口头说一句或跳过那行（讲稿里有）。有人会问"法官只加 0.003，怎么又能动 50 个点"——平均小是因为大多数案子是轻罪、法官意见一致；重罪里差异大（第 10 页分层 AUC 是证据）。
- 第 12 页：页面只放标记率比 1.44 vs 法官 1.24；FPR 比 1.45 在备注里，别两个数混着说。

## 问答备用（不在台上讲，被问到再答）

**为什么不用简单模型？（Yanqi 答）** 逻辑回归更好解释，2024 年只差 0.012（0.925 vs 0.937）。选 XGBoost 是事先定的规则：2023 年 AUC 最高的胜出，看结果后不改规则。逻辑回归一直留着做对照，主要结论两个模型都成立（区、法官的增量都约 +0.003）。如果法院真要用，简单模型也是合理选择。

> "Logistic regression is easier to explain and only 0.012 behind on 2024. We fixed the rule before looking: best 2023 AUC wins. We kept logistic as a check, and the main findings hold in both. For real court use, the simpler model would be a fair choice."

**前科字段的时点问题（Yiling 答）**：六个前科/待决计数，数据字典没写清是截至哪天统计的。去掉它们，AUC 从 0.935 降到 0.900，但模型之间的排名不变，结论不受影响。

**换成简单模型，种族差距还在吗？（Yixuan 答）** 在。逻辑回归用它自己 2023 年定的阈值 0.343，黑人标记率 13.9%、白人 9.5%，比值 1.46；误报率 0.061 vs 0.042，比值 1.45，和 XGBoost 几乎一样。说明差距来自数据里的历史决定，和选哪个模型无关。这是用 2024 年那次一次性测试存下的预测算的，没有重新跑测试。

## 排练清单（12/1）

1. 每人单独计时一遍自己的段，记下秒数
2. 全组连起来走一遍，含翻页和交接，总时间 17 分钟以内
3. 每人准备 1–2 个自己段里最可能被问的问题（`docs/项目一页纸_给全组_2026-11-30.md` 第 9 节）；重点互相讲一遍第 12 页的反推公式和第 10 页的 permutation，不是自己的页也要能答
4. **Discussant 任务**（老师要求每组给另一组提第一个问题）：**Xinhui 负责**（她的段最短），周三听被分配的那组时记两个问题，偏"谁用、怎么用"或"数据泄露 / 分数标注"。要换人群里说一声
5. 老师清单：每个分数都标了来源年份 ✔；两篇以上文献核实过 ✔；每个人能解释每个数字
