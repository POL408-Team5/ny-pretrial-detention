# Yiling · 第 13–14 页讲稿（中英对照）

接在 Yixuan 第 12 页之后，讲完转入问答。约 3.5 分钟（459 词）。

**一句话主线**：误差可以拉平，但会让另一部分人得不到提醒，选哪个要由法院决定 → 保释决定大部分跟着案情走，剩下的部分就是律师要准备、法院要复查的地方。

上台前只记这几个数：**0.351 → 0.488；误报 6% → 3.8%；召回 0.67 → 0.56；每 1,000 人少错标 19、多漏 15；Queens +4、Bronx −2；约一半法官；0.93；三分之一。**

---

## 第 13 页 · A separate threshold evens out errors but misses more

页面：上面一张表（黑人 0.351 / 黑人 0.488 / 白人 0.351），两行关键词，底部橙框 "Fewer false alarms means more missed warnings. The court has to decide which matters more."

### ① 承上

> **EN** Thank you. So Yixuan showed that the model flags Black defendants more often, because the decisions it learned from did. Can we correct that?
>
> **中** 谢谢。刚才 Yixuan 讲到，模型对黑人被告的标记更多，因为它学习的那些决定本身就是这样。那我们能不能纠正？

**解释**：先把 Yixuan 的结论用一句话复述，听众就知道这页要回答什么。

### ② 三个可以动手的地方

> **EN** From class, there are three places to act: before, in, and after the model. Before: race is not an input, and the gap does not come from the borough or judge. In the model: reweighting or fairness constraints, which we list as next steps. After the model, which we tried: a separate threshold for each group.
>
> **中** 课上讲过，可以在三个地方动手：模型之前、模型之中、模型之后。模型之前：种族本来就不是输入，差距也不是从区或法官那里来的。模型之中：重新加权或加公平约束，我们列为下一步。模型之后，也就是我们试的：给每个组设不同的阈值。

**解释**：这是 Week 8 课件 "What can we do about a gap?" 的框架，老师会认得。"差距不是从区或法官来的"依据是：只用案情的模型，黑人和白人的误报率差距一样存在（0.065 vs 0.042）。

### ③ 怎么做、效果如何（手指表格）

> **EN** Everyone started with the same cut-off, 0.351. On 2023 data we found a higher cut-off for Black defendants, 0.488, and applied it unchanged to 2024. False alarms for Black defendants drop from six percent to 3.8, and recall from 0.67 to 0.56. Both now match the White group.
>
> **中** 一开始所有人都用同一条线 0.351。我们在 2023 年的数据上，给黑人被告找了一条更高的线 0.488，然后原样用在 2024 年。黑人被告的误报率从 6% 降到 3.8%，召回从 0.67 降到 0.56，两项现在都和白人组一样了。

**解释**：
- **阈值是什么**：模型给每个人一个概率，要和法官"设 / 不设"比，就要划一条线，超过这条线算模型说"会设保释"。
- **0.351 怎么来**：在 2023 年上，让"模型说会设的人数" = "法官实际设了的人数"（约 12.8%），按分数排序取那个位置。测试前就冻结了。
- **0.488 怎么来**：只用 2023 年，从 0.050 起每次加 0.001，找到第一条让黑人误报率不高于白人误报率的线。2024 年不再找。这是测试之后做的"假如"演示，不替换主结果。
- **为什么要给黑人单独抬高**：模型给黑人被告的分数整体偏高（它学的是法官的历史决定，法官对黑人被告设保释的比例本来就更高：13.2% vs 10.7%），所以同一条线下，被法官放了的黑人被告更容易越过线，被错标。

### ④ 代价

> **EN** But look at what that means in practice. Out of every thousand Black defendants, about nineteen fewer people are wrongly flagged, and about fifteen more people who did get bail are missed, so their lawyer is not warned. You cannot have both. And setting different cut-offs by race is legally contested in a court. So the court has to decide which error matters more.
>
> **中** 但看看这在实际中意味着什么：每 1,000 个黑人被告里，被错标的人少了大约 19 个，但真被设了保释、模型却没提醒的人多了大约 15 个，他们的律师就没有提前准备。两者不能兼得。而且在法院里按种族设不同的阈值，法律上是有争议的。所以哪种错误更要紧，要由法院来决定。

**解释**：每 1,000 个黑人被告里，法官设保释约 132 人。
- 用 0.351：抓对 89，误报 52
- 用 0.488：抓对 74，误报 33
- 误报少 19（52 − 33），漏报多 15（89 − 74）

"召回少 11 个点"就是这 15 个人。对 Maya 来说，就是 15 个当事人她没提前准备。

---

## 第 14 页 · Bail decisions mostly follow the case, but not all of them

页面：两个对话框（Maya、法院研究办公室），左边四条结论，右边 Limitations 和 Next steps 分开两块。

### ① 回到两个用户

> **EN** To conclude, back to our two users. Maya, the night before: Mr. Gru's file points to bail, around sixty percent, so tonight she lines up the bail fund and drafts a request for conditions.
>
> **中** 最后回到我们的两个用户。Maya，开庭前一晚：Mr. Gru 的案卷显示大概率会被设保释，大约 60%，所以她今晚就去联系保释基金，准备附条件释放的申请。

**解释**：呼应 Shuyi 开头的故事。60% 来自全特征模型（皇后区、没见过的法官 63%；只看案情 58%），说"大约 60%"即可。

> **EN** The court's research office, after the fact: for files that look alike, Queens sets bail about four points more often than the case alone would predict, and the Bronx about two points less. Around half of the judges also differ clearly from what their cases predict, about a third above and a fifth below. That does not mean those judges are wrong; judges are not randomly assigned. It tells the office where to start reviewing.
>
> **中** 法院研究办公室，事后来看：案卷差不多的案子，皇后区设保释的比例比只看案情预测的高大约 4 个点，布朗克斯低大约 2 个点。大约一半的法官也和他们案子的预期有明显差别，大约三分之一偏高、五分之一偏低。这不代表这些法官判错了，因为法官不是随机分配的。它告诉法院应该从哪里开始复查。

**解释**：
- 做法：用只看案情的模型，算出每个区"按案情应该有多少人被设保释"，和实际比。皇后区实际 15.1%、预期 10.7%，差 +4.4；布朗克斯 10.3% vs 12.3%，差 −2.0。都有置信区间，不含 0。
- 为什么用"只看案情"的模型：要问的是"案情一样时，区和法官带来多少差别"。如果模型里已经有区和法官，这部分差别就被吃掉了。
- 法官：119 位有足够案子的法官，32% 显著偏高，19% 显著偏低。
- **不要说"残差 residual"**，说"比按案情预期的高 / 低"。
- 时间紧的话，"Around half of the judges..."这句可以删。

### ② 四个发现

> **EN** Four findings. Bail decisions mostly follow the case: AUC 0.93 on a year the model never saw, which fits a law that ties bail to the charge. The borough and the judge add little on average, more where the judge has discretion. About one in three bail decisions is not anticipated from the file: judgment, or facts the data does not hold. So this is a preparation and monitoring aid, not a decision tool. And the errors are unequal by race because the decisions were.
>
> **中** 四个发现。第一，保释决定大部分跟着案情走：只看案情，在模型没见过的一年上 AUC 是 0.93，这和法律把保释跟指控挂钩是一致的。第二，区和法官平均只加一点点，在法官有裁量权的地方加得更多。第三，大约三分之一的保释决定从案卷里预测不出来，那是法官的判断，或者数据里没有的信息，所以这只能帮助准备和监督，不能拿来做决定。第四，模型的误差在不同种族之间不一样，因为它学的那些决定本身就不一样。

**解释**：
- 0.93：2024 年只看案情 0.930，全特征 0.937。
- "加一点点"：区 +0.004、法官 +0.003；暴力重罪里两者合计 +0.023。
- "三分之一"：漏报率 37%，即实际被设保释的 16,344 人里，模型漏了 6,047 人。
- 第四条是把第 12、13 页收个尾。

### ③ 局限和下一步

> **EN** Two limits. We predict the historical decision, not a right answer, and the borough and judge effects are predictive, not causal. And the bail law changed in 2022 and 2023, inside our window. Next, we would try in-model fairness methods, and look at bail amounts and at failure to appear, which is what the law actually cares about.
>
> **中** 两个局限。我们预测的是历史上的决定，不是正确答案；区和法官的效应是预测上的，不是因果。另外，保释法在 2022 和 2023 年改过，就在我们的数据期间里。下一步，我们想试模型内部的公平方法，再研究保释金额，以及释放后有没有按时出庭，这才是法律真正关心的。

**解释**：
- "不是因果"：法官不是随机分配的，可能某些法官专门审某类案子。
- 法律修改：2022-05-09、2023-06-02 生效。2023 年那次删掉了"必须选最不严格的措施"这一要求。
- "法律真正关心的"：CPL 510.10 规定法官决定的标准是被告会不会回来出庭。

### ④ 转问答

> **EN** Thank you. We are happy to take questions.
>
> **中** 谢谢大家，欢迎提问。

---

## 问答准备

### 主持方法
- 问题来了先复述一句，给自己和队友几秒时间。
- 能一句话答的自己答；细节转给负责的人：法律和用户 → Shuyi；文献和数据 → Xinhui；模型和泄露 → Yanqi；Mr. Gru 和反推公式 → Yixuan。
- 每个问题 1 分钟以内，6 分钟大概 4–5 个。

### 你最可能被问的

**1. 阈值是什么？怎么定的？**
> **EN** The model gives each person a probability. To compare it with the judge's yes-or-no, we need a cut-off. We set it on 2023 by one rule: the model flags as many people as judges actually did, about 13 percent. That gives 0.351, and we used it unchanged on 2024.
>
> **中** 模型给每个人一个概率，要和法官的"是 / 否"比较，就要一条分界线。我们在 2023 年按一条规则定：模型标记的人数和法官实际设保释的人数一样，大约 13%。得到 0.351，2024 年原样使用。

**2. 为什么不用 0.5？**
> **EN** Only about 13 percent of cases get bail. At 0.5 the model would flag far fewer people than judges did and miss many.
>
> **中** 只有约 13% 的案子被设保释，用 0.5 的话模型标的人远少于法官，会漏掉很多。

**3. 0.488 是不是试出来让结果好看的？**
> **EN** No. The target was fixed first: bring the Black false-alarm rate down to the White rate. We searched on 2023 only and applied it to 2024 without searching again. It is a what-if after the main analysis, not part of the frozen model.
>
> **中** 不是。目标先定好：让黑人的误报率降到白人的水平。只在 2023 年上找，2024 年不再找。这是主分析之后做的"假如"演示，不属于冻结的模型。

**4. 你们推荐法院用分组阈值吗？**
> **EN** We don't recommend it. It removes one error by adding another, and race-specific thresholds are legally contested. We show the trade-off so the court can see it.
>
> **中** 我们不推荐。它减少一种错误的同时会增加另一种，而且按种族设阈值法律上有争议。我们把这个取舍摆出来，让法院看到。

**5. 为什么不能让所有指标都相等？**
> **EN** The two groups have different bail rates, 13.2 and 10.7 percent. When base rates differ, equal precision and equal false-alarm rates cannot both hold. You can see it in the table: after the adjustment, false alarms match but precision moves apart, 0.69 versus 0.62.
>
> **中** 两组本来的保释比例不同（13.2% 和 10.7%），这时精确率相等和误报率相等不可能同时成立。表里就能看到：调完以后误报率对齐了，精确率反而分开了，0.69 对 0.62。

**6. 为什么不把所有人的线都抬高？**
> **EN** Then White defendants would be missed more too, and the gap would still be there. The problem is not that the line is too low; it is that the same line works differently for the two groups.
>
> **中** 那样白人被告也会被漏掉更多，两组之间的差距还在。问题不在线太低，而在同一条线对两组效果不同。

**7. 区和法官的差异是法官造成的吗？**
> **EN** We can't say that. Judges are not randomly assigned, so some may hear harder cases in ways the data does not show. It is a list of where to look, not a ranking.
>
> **中** 我们不能这么说。法官不是随机分配的，有的法官可能审的案子更难，而数据里看不出来。这是一份"该去看哪里"的清单，不是排名。

**8. 模型能告诉法官该怎么判吗？**
> **EN** No. It learns past decisions, including their biases. It is for people outside the decision: the defense before, oversight after.
>
> **中** 不能。它学的是过去的决定，包括其中的偏差。它是给决定之外的人用的：事前的辩方，事后的监督。

**9. 2024 年为什么只跑一次？谁跑的？**
> **EN** Running it more than once would be tuning on the test set. I ran it once on November 15th; the run log records the code version, and the code refuses a second run.
>
> **中** 跑多次就等于在测试集上调参。我在 11 月 15 日跑了一次，运行日志记了代码版本，代码会拒绝第二次运行。

**10. 数据有什么问题？**（被问到数据质量时再说）
> **EN** Six criminal-record counts have an undocumented reference date. Without them the AUC falls from 0.935 to 0.900, but the ranking of models does not change.
>
> **中** 六个前科和待决计数，数据字典没写清楚统计到哪一天。去掉它们 AUC 从 0.935 降到 0.900，但模型之间的排名不变。

**11. 下一步最想做什么？**
> **EN** First, confirm the record-timing question with the court's research division, since it is the one data issue that could move the numbers. Then in-model fairness methods and failure to appear.
>
> **中** 先向法院研究部门确认前科字段的时点，因为这是唯一可能影响数字的数据问题。然后是模型内部的公平方法和释放后是否按时出庭。

**12. 为什么不用简单模型？**（Yanqi 答，你可以补一句）
> **EN** Logistic regression is only 0.012 behind on 2024, and the main findings hold in both. For real court use, the simpler model would be a fair choice.
>
> **中** 逻辑回归在 2024 年只差 0.012，主要结论在两个模型里都成立。如果法院真要用，简单模型也是合理的选择。

---

## 数字来源（被追问时）

| 数字 | 文件 |
|---|---|
| 0.351、0.488、表里所有比例 | `reports/c05_test_group_threshold.csv` |
| 13.2% / 10.7% 的反推 | `reports/c05_test_rates_by_race.csv` |
| Queens +4.4、Bronx −2.0 等 | `reports/c04_test_county_residuals.csv` |
| 32% / 19% 的法官 | `reports/c04_test_judge_residual_summary.csv` |
| AUC 0.930 / 0.937、增量 | `reports/bd07_test_metrics.csv`、`bd07_test_increments.csv` |
| 漏报 37% | `reports/bd07_test_confusion.csv` |
| 0.935 → 0.900 | `reports/a106_d14_valid.csv` |
| 2024 只跑一次 | `reports/bd07_test_run_log.json` |
