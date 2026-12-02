# Yiling · 第 13–14 页讲稿（中英对照，口语版）

更新 2026-12-02 下午：按口语习惯改成短句，去掉了"X, not Y"这类对比句式。接在 Yixuan 第 12 页之后，讲完转入问答。约 492 词。短句说得比长句快，实际大约 3.4 分钟，排练时计一下时。

**一句话主线**：误差可以拉平，但会让另一部分人得不到提醒，选哪个要由法院决定 → 保释决定大部分跟着案情走，剩下的部分就是律师要准备、法院要复查的地方。

**上台前只记这几个数**：0.351 → 0.488；误报 6% → 3.8%；召回 0.56；每 1,000 人少错标 19、多漏 15；Queens +4、Bronx −2；约一半法官；**0.93**；三分之一。

**发音**：**bail**（不是 bell）、**defendants**（被告，不是 defenders）、Bronx、Maya、lawyer is not warned、errors、decisions。

**如果超时，先删这两句**：第 14 页 "As for the judges, they show the same pattern. About half of them are clearly different from what their cases predict." 和 "That makes sense, because the law ties bail to the charge."

---

## 第 13 页 · A separate threshold evens out errors but misses more

> **EN** As Yixuan showed, the model flags Black defendants more often, because it learned from past decisions. So how can we close that gap? From class, there are three places to act: before, in, and after the model.
>
> **中** 正如 Yixuan 讲的，模型对黑人被告标记得更多，因为它是从过去的决定里学的。那怎么缩小这个差距？课上讲过，可以在三个地方动手：模型之前、模型之中、模型之后。

*解释*：承上：先用一句话复述 Yixuan 的结论。

> **EN** Before the model: race is already not an input. And we checked that the gap does not come from the borough or the judge. In the model: reweighting or fairness constraints. That is our next step. After the model is what we tried: a different threshold for each group.
>
> **中** 模型之前：种族本来就不是输入。我们也检查过，差距不是从区或法官来的。模型之中：重新加权，或者加公平约束，这是我们的下一步。模型之后，就是我们试的：给每个组设不同的阈值。

*解释*："差距不是从区或法官来的"：只用案情的模型，黑人和白人的误报率差距一样存在（0.065 vs 0.042）。重新加权、公平约束是 Week 8 课件里"模型之中"的方法。

> **EN** The threshold is the cut-off. Above it, the model says "bail". At the start, everyone uses the same cut-off, 0.351. But the model gives Black defendants higher scores on average, because of the past decisions. So we raised the cut-off for Black defendants to 0.488. Then false alarms drop from 6% to 3.8%. And recall goes to 0.56. Both now match the White group.
>
> **中** 阈值就是一条分界线，模型给的概率超过它，就算模型说"会设保释"。一开始所有人都用同一条线 0.351。但模型给黑人被告的分数整体更高，因为过去的决定就是这样。所以我们把黑人被告的线提高到 0.488。这样误报从 6% 降到 3.8%，召回变成 0.56，两项都和白人组一样了。

*解释*：0.351：在 2023 年上让模型标记的人数 = 法官实际设保释的人数（约 12.8%），测试前冻结。0.488：只用 2023 年，找第一条让黑人误报率不高于白人的线，2024 年原样使用；是测试后做的"假如"演示。

> **EN** But this has a cost. Out of every thousand Black defendants, about 19 fewer people are wrongly flagged. But about 15 more people who did get bail are missed, so their lawyer is not warned. And setting different cut-offs by race is legally contested. So the court has to decide which error matters more.
>
> **中** 但这是有代价的。每 1,000 个黑人被告里，被错标的人少了大约 19 个，但真被设了保释、却被漏掉的人多了大约 15 个，他们的律师就没有收到提醒。而且按种族设不同的分界线，在法律上有争议。所以哪种错误更要紧，要由法院来决定。

*解释*：每 1,000 个黑人被告（约 132 人被设保释）：0.351 下抓对 89、误报 52；0.488 下抓对 74、误报 33。误报少 19，漏报多 15，这 15 人就是"召回少 11 个点"。

---

## 第 14 页 · Bail decisions mostly follow the case, but not all of them

> **EN** To conclude, let's go back to our two users.
>
> **中** 最后，回到我们的两个用户。

*解释*：呼应 Shuyi 开头的故事。

> **EN** First, Maya, the night before the hearing. Mr. Gru's file points to bail, about 60%. So tonight, she calls the bail fund.
>
> **中** 第一个是 Maya，开庭前一晚。Mr. Gru 的案卷显示大概率会设保释，大约 60%。所以她今晚就去联系保释基金。

*解释*：60%：全特征模型，皇后区、没见过的法官为 63%，只看案情为 58%，说"大约 60%"即可。

> **EN** Second, the court research office. For similar cases, Queens sets bail about 4 points more than we'd expect. The Bronx is about 2 points less. As for the judges, they show the same pattern. About half of them are clearly different from what their cases predict.
>
> **中** 第二个是法院研究办公室。案情差不多的案子，皇后区设保释的比例比我们预期的高大约 4 个点，布朗克斯低大约 2 个点。法官也是这样，大约一半的法官和按案情预测的有明显差别。

*解释*："比我们预期的" = 比只看案情的模型预测的。皇后区实际 15.1%、预期 10.7%（+4.4）；布朗克斯 10.3% vs 12.3%（−2.0）。119 位法官中，32% 显著偏高，19% 显著偏低。

> **EN** That could be because some judges get tougher cases, in ways our data can't see. But the office can check those judges first.
>
> **中** 这可能是因为有的法官分到的案子更重，只是我们的数据看不出来。但研究办公室可以先去查这些法官。

*解释*：法官不是随机分配的，所以不能说是法官造成的。复查的是：案情相似、结果和预期差得多的那些案子。

> **EN** So, four main findings.
>
> **中** 所以，四个主要发现。

> **EN** One. Bail decisions mostly follow the case. Our AUC is 0.93, on a year the model never saw. That makes sense, because the law ties bail to the charge.
>
> **中** 第一，保释决定大部分跟着案情走。在模型没见过的一年上，AUC 是 0.93。这说得通，因为法律把保释和指控挂钩。

*解释*：0.93 = 2024 年只看案情（全特征 0.937）。

> **EN** Two. The borough and the judge only add a little on average. But they matter more in serious cases, where the judge has more choice.
>
> **中** 第二，区和法官平均只加一点点，但在严重的案子里更重要，因为那里法官有更多选择。

*解释*："平均只加一点点"：区 +0.004、法官 +0.003；暴力重罪里合计 +0.023。

> **EN** Three. About one in three bail decisions can't be predicted from the file. That part is the judge's own call, or something our data doesn't have. So this tool is for preparing and monitoring. The decision stays with the judge.
>
> **中** 第三，大约三分之一的保释决定没法从案卷里预测出来。那部分是法官自己的判断，或者是我们数据里没有的东西。所以这个工具是用来准备和监督的，决定还是由法官来做。

*解释*："三分之一"：漏报率 37%，实际被设保释的 16,344 人中模型漏了 6,047 人。

> **EN** Four. The errors are different by race, because the past decisions were.
>
> **中** 第四，误差在不同种族之间不一样，因为过去的决定就是这样。

*解释*：收尾第 12、13 页。

> **EN** We have two limits. First, our model learns from what judges did in the past. That may differ from what they should do. And the borough and judge results show us differences. They don't tell us why.
>
> **中** 我们有两个局限。第一，模型学的是法官过去做了什么，这可能和他们应该怎么做不一样。另外，区和法官的结果只告诉我们有差别，没告诉我们为什么。

*解释*："不告诉我们为什么" = 预测上的差异，不是因果。

> **EN** Second, the bail law changed in 2022 and 2023, during our data years.
>
> **中** 第二，保释法在 2022 和 2023 年改过，就在我们的数据年份里。

*解释*：修正案 2022-05-09、2023-06-02 生效；2023 年那次删掉了"必须选最不严格措施"的要求。

> **EN** Next, we'd like to try fairness methods inside the model. We also want to look at whether people come back to court. That's what the law really cares about.
>
> **中** 下一步，我们想试模型内部的公平方法，也想看看被告有没有按时回来出庭，这才是法律真正关心的。

*解释*："有没有回来出庭" = failure to appear，是 CPL 510.10 规定的判断标准。

> **EN** Thank you. We're happy to take questions.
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
