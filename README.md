# 有来有往

[打开工作台](https://dongshg3.github.io/laiwang/) · [开场灵感](https://dongshg3.github.io/laiwang/#open) · [形象展示](https://dongshg3.github.io/laiwang/#profile) · [约会计划](https://dongshg3.github.io/laiwang/#date) · [关系推进](https://dongshg3.github.io/laiwang/#guide)

给微信聊天、约会和个人展示提供中文参考。把最近几轮对话粘进输入框，用「我」和「对方」标清双方，选好目标后点「给我回复建议」。点铅笔可编辑，星标收藏，复制后自行决定是否发送。

## 常用入口

- 在「聊天军师」点「核对双方」可以逐句调整说话人。系统会参考前后几轮对话，区分暂时没空、提出替代时间和多次没有约成等情况。看不准的地方可以用「换个理解」调整。
- 已经写了消息时，用「检查草稿」看看是否有连续追问、揣测动机或给对方施压的措辞。
- 打开「技能库 → 对话案例」查 [24 个原创虚构案例](skills/lai-wang/references/cases.md)，涵盖认识破冰、回应日常、见面邀约、确认心意、相处修复和尊重边界。可以按「加班」「改约」「合照」等关键词搜索。
- 打开「技能库 → 资料手册」查 [14 份资料和原文链接](skills/lai-wang/references/reading.md)。每条都区分原文结论和在聊天中的用法。
- 在「形象展示」比较照片缩到聊天列表时的效果。在「约会计划」按预算、室内外、时长筛选 9 种行程。费用为估计值，不含交通。

## 工作方式

- 网页用浏览器内的规则和中文例句提供建议，不联网调用模型。复杂对话、反话、称呼、截图和多轮意图需要自己再判断。
- 选图只在当前页面试排，模拟头像默认跟随首图，也可单独指定。网页不读取微信或自动代发。
- 只把主动收藏的句子写到当前浏览器。网页打开时需获取静态资源，页面不会将聊天和照片上传到网站。公共设备用完请清空输入、移除私人收藏，并留意剪贴板。
- 点「技能库」可复制提问。粘贴到 Codex 前请核对身份信息。截图需自行打码和添加。内容由你提交给所选服务后，按对应服务的方式处理。
- 直接用浏览器打开 `index.html` 即可本地运行，保留其余静态文件的相对位置即可。

## 配套技能

本项目的中文入口是 [lai-wang](skills/lai-wang/SKILL.md)。将整个 [lai-wang 技能目录](skills/lai-wang/) 放进 Codex 的技能目录即可独立使用，例如 `$lai-wang 我想延续这个话题，帮我写一句简短的回复`。

下列项目各自独立，网页不会下载或执行它们。

- [狗头军师](https://github.com/shengjidaguai-china/goutoujunshi) 涵盖关系事实、情感支持、回复和边界。
- [Claude Dating Skills](https://github.com/joshpocock/claude-dating-skills) 提供开场、选图、简介和约会等专项技能。
- [Crushable Wingman](https://github.com/yxp934/crushable-wingman-skill) 提供对话复核和后续分支的参考。
- [知几](https://github.com/1wu-davy-2/zhiji-relationship) 提供多角度审视关系的思路。
- [狗头军师暖男优化版](https://github.com/liuzitong901/goutoujunshi-warm-fork) 展示了同一场景用不同篇幅回应的方法。
