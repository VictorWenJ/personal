// 中介手册示范答案，清理 PDF 换行；核验提醒结合后续上下文。
const answers = {
  "Q01": {
    "en": "I am a backend software engineer with around five years of professional experience, mainly in Java-based systems. I worked at Qunar on travel-related backend services, and later at Momo in the intelligent computing area, where I contributed to content moderation, customer service, and AI-related platforms. My work has covered requirement clarification, solution design, core development, release support, and production stability. One project I am particularly proud of involved building a unified system for managing and retrieving moderation-related content. It required both engineering ownership and coordination with other teams. More recently, I completed an English-language course in New Zealand to strengthen my ability to work in an international environment. I am now looking for a role where I can bring reliable backend engineering experience, collaborate openly, and continue developing practical AI-enabled applications.",
    "zh": "我是一名以后端为核心的软件工程师，拥有约五年的职业开发经验，主要使用 Java。我曾在去哪儿参与旅游业务后端服务，在陌陌的智能计算相关团队参与内容审核、智能客服和 AI 应用平台建设。我的工作覆盖需求澄清、方案设计、核心开发、发布支持和线上稳定性保障。其中一项令我印象深刻的工作，是参与建设统一的违规素材管理与检索系统，需要工程推进和跨团队协作。之后，我在新西兰完成了英语语言课程，希望增强在国际环境中的工作能力。现在希望在新岗位中贡献可靠的后端工程经验，保持开放协作，并继续发展可落地的 AI 应用能力。",
    "intent": "核查履历一致性；能否用 90 秒讲出“背景—贡献—动机”；是否避免堆砌技术名词。",
    "note": "确认“约五年”口径；项目与个人贡献保持一致；别把英语课程说成已经证明具备流利商务英语。 结合最新履历补充好未来的 AI 口语对练经历。"
  },
  "Q02": {
    "en": "I started my career in 2020 after studying software engineering, and my early work gave me a practical foundation in application delivery and quality assurance. At Qunar, I moved closer to business-critical backend services, where data consistency and reliability mattered. In 2022, I joined Momo and expanded into larger, more complex systems supporting intelligent content operations. Over time, I took on broader responsibilities, including solution discussions, delivery coordination, and production support. The next career decision I made was to invest in my English skills through a course in New Zealand in 2025. Looking back, the connecting theme is that I have gradually moved from implementing individual features to taking responsibility for systems and their real-world outcomes. For my next role, I want that same combination of engineering ownership and continuous learning.",
    "zh": "我在 2020 年软件工程专业毕业后开始职业生涯，早期工作打下了应用开发、测试和交付基础。在去哪儿，我接触了更强调数据一致性和稳定性的业务后端。2022 年进入陌陌后，我参与规模更大、协作更复杂的智能内容相关系统，并逐渐承担方案讨论、交付协调和上线保障等更多职责。2025 年，我选择通过新西兰英语课程加强语言能力。回顾这些选择，主线是从完成单项开发任务，逐渐走向对系统交付和实际结果负责。下一阶段，我希望延续工程责任感与持续学习相结合的发展路径。",
    "intent": "检查时间线是否清楚、职业选择是否有逻辑，以及是否有成熟的自我认知。",
    "note": "各次离职原因未在简历中披露，若被追问必须真实说明，不可把推断当作事实。 结合最新履历补充好未来的 AI 口语对练经历。"
  },
  "Q03": {
    "en": "I am interested in building a long-term career in Germany because I want to work in an environment where engineering reliability, clear responsibilities, and collaborative problem-solving are taken seriously. What attracts me is not simply moving abroad; it is the opportunity to contribute to products that need to be maintainable and dependable over time. My background in backend systems and AI-enabled applications could be useful in teams facing these challenges. I also understand that relocating is a major commitment. I would need to adapt to a new workplace, communication style, and language environment, and I am prepared to approach that deliberately. I would rather join a team where my skills are genuinely relevant and build trust through delivery than treat relocation itself as the final goal.",
    "zh": "我希望在德国发展长期职业生涯，是因为我重视工程可靠性、清晰的责任分工和通过协作解决问题的工作环境。吸引我的不只是出国本身，更是参与需要长期维护、可持续运营的软件产品。我在后端系统和 AI 应用工程化方面的经验可能有助于这类团队。我也理解跨国迁移是重大决定，需要适应新的工作方式、沟通环境和语言要求，因此希望有计划地完成这个过程。与其把赴德当作终点，我更愿意找到真正适合自己能力的团队，通过可靠交付建立信任。",
    "intent": "动机是否积极、长期、现实；是否只谈薪资/福利；是否尊重岗位本身。",
    "note": "“长期发展”“愿意适应”须由本人认同；准备动作（德语、城市研究、家庭安排等）简历未记载，不能虚构。"
  },
  "Q04": {
    "en": "What attracted me first was [a specific product, customer problem, or engineering mission from the company website]. I also noticed that this role involves [two or three responsibilities taken directly from the job description], which connects well with my experience in backend delivery, cross-team coordination, and stable production services. At Momo, I worked on systems where a good solution needed to be practical for the business and reliable after release. I would like to bring that approach to [company or team name]. I am not looking for just any position abroad. I want to understand the team's actual challenges, contribute where I can add value, and grow with a product over time. I would be interested to learn how success is measured during the first six months.",
    "zh": "最先吸引我的是贵公司在【官网中核实的具体产品、客户问题或工程使命】上的工作。我也注意到岗位职责涉及【从真实 JD 中挑选的 2—3 项职责】，这与我的后端交付、跨团队协作和生产环境稳定性保障经验契合。在陌陌，我参与过需要同时兼顾业务实用性和上线稳定性的系统。我希望把这种工作方式带到【具体团队】。我不是只想找一个海外岗位，而是希望了解团队真正面临的挑战，在能创造价值的地方贡献经验，并长期参与产品建设。我也希望进一步了解这个岗位前六个月的成功标准。",
    "intent": "是否认真研究本公司、JD、产品，不是否定别的公司，避免模板式赞美。",
    "note": "必须替换三处方括号；没有目标公司/JD 时这题不能原封不动背诵。"
  },
  "Q05": {
    "en": "I would describe my value as a combination of backend fundamentals, production ownership, and experience connecting software systems with AI capabilities. I have worked across the full delivery cycle, not only implementing features but also supporting testing, release, monitoring, and issue resolution. For example, my Momo projects involved multiple internal stakeholders and systems that needed to remain stable while business requirements evolved. I have also worked on AI-related products such as customer-service assistance and content workflows. I do not claim to be a machine-learning researcher. My strength is turning application requirements into maintainable, observable services and working effectively with product, testing, and algorithm teams. That is the contribution I would aim to make from the start.",
    "zh": "我的优势是把后端基础能力、生产环境责任意识与 AI 应用对接经验结合起来。我参与过从需求、开发、测试、上线到监控和问题处理的完整交付过程，不只负责写功能。陌陌的项目需要在业务需求持续变化时协调多个团队并保持系统稳定。我也参与过智能客服和内容处理等 AI 相关产品，但不会把自己包装成机器学习研究人员。更准确的定位是：把应用需求转化为可维护、可观察的服务，并有效地与产品、测试和算法团队合作。我希望在入职后尽快提供这种价值。",
    "intent": "岗位匹配度、适度自信、边界感；能否解释“高级”意味着责任而非头衔。",
    "note": "需匹配所投岗位；不要宣称掌握简历未展示的德国产业知识。 结合最新履历补充好未来的 AI 口语对练经历。"
  },
  "Q06": {
    "en": "I see AI application engineering as an extension of strong backend engineering rather than a complete change of profession. A useful AI feature still needs clear interfaces, stable execution, monitoring, reasonable failure handling, and collaboration with users and other teams. Those are areas where my Java background is relevant. At Momo, I contributed to both conventional backend platforms and products that integrated AI capabilities. That helped me appreciate the difference between an interesting prototype and something people can rely on in production. I am therefore open to a senior backend role with AI-related responsibilities, or an AI application role that values solid software engineering. My priority is a role where I can contribute meaningfully rather than chase a particular job title.",
    "zh": "我认为 AI 应用研发是扎实后端工程能力的延伸，而不是完全改行。真正能投入使用的 AI 功能仍需要清晰接口、稳定执行、监控、异常处理，以及与用户和团队的协作，这些正是 Java 后端经验能够发挥作用的地方。在陌陌，我既参与传统后端平台，也参与 AI 能力集成项目，因此体会到“原型能运行”和“产品能稳定使用”的区别。我愿意考虑带有 AI 相关职责的高级后端岗位，也愿意考虑重视软件工程基础的 AI 应用岗位。比起追求某个头衔，我更在意能否产生实际贡献。",
    "intent": "职业定位清晰、不夸大 AI 能力、选择岗位有合理边界。",
    "note": "个人岗位优先级需要本人确认；不能向 HR 承诺接受实际上不愿做的岗位。 结合最新履历补充好未来的 AI 口语对练经历。"
  },
  "Q07": {
    "en": "My time at Momo was an important stage in my development. I worked on large-scale business systems and learned to take responsibility across development and production support. I left in June 2025. The specific reason was [state the actual, verifiable reason in one or two sentences]. I want to explain that decision clearly rather than present a vague story. After leaving, I completed an English-language certificate course in New Zealand between July and November 2025, which was a deliberate investment in my international communication skills. The experience helped me think carefully about the environment in which I want to build the next stage of my career. I am grateful for what I learned at Momo and want to apply that experience in a role with a good long-term fit.",
    "zh": "陌陌是我职业发展中重要的一段经历，我参与了较大规模的业务系统，学习了如何对开发和线上运行承担责任。我在 2025 年 6 月离职，具体原因是【用一两句话如实说明、可核实】。我希望清楚解释这个决定，而不是含糊带过。离职后，我在 2025 年 7 月至 11 月完成了新西兰英语证书课程，这是对国际沟通能力的主动投入。这段经历也让我更认真地思考未来适合怎样的工作环境。我感谢在陌陌获得的经验，希望将其用于长期匹配的新岗位。",
    "intent": "判断离职动机是否真实、是否对前雇主不当指责、是否可能短期再次离职。",
    "note": "离职真实原因、是否主动离职、证明人均未见简历，严禁编造；请填真实事实。"
  },
  "Q08": {
    "en": "I had already worked on demanding software projects, but I recognized that technical skills alone would not be enough if I wanted to work effectively in an international team. I wanted to improve the part of my profile that could limit my future opportunities: communication in English. That is why I enrolled in an English-language certificate course in New Zealand from July to November 2025. For me, it was not a break from professional development but a deliberate investment in it. A language course does not automatically make someone fluent in engineering discussions, so I continue to treat real communication practice as an important part of my preparation. I hope to combine clearer communication with the technical responsibility I have developed through work.",
    "zh": "此前我已经参与过有较高要求的软件项目，但意识到如果想在国际团队中有效工作，只有技术能力还不够。英语沟通可能成为未来发展的限制，因此我在 2025 年 7 月至 11 月参加了新西兰英语语言证书课程。对我来说，这不是停止职业发展，而是有意识的能力投入。不过，完成语言课程并不自动代表已经能够流畅处理所有技术会议，因此我仍把实际英文沟通练习视为重要准备。我希望把更清晰的表达能力与已有的工程责任意识结合起来。",
    "intent": "能否解释学习投资、态度是否积极、是否对语言能力保持真实表述。",
    "note": "英语课程的具体进步和真实交流场景需补充；NZCEL Level 5 不应直接换算成雅思或 CEFR 等级。"
  },
  "Q09": {
    "en": "After completing my English course in November 2025, I spent the period from December 2025 to [current month] on [insert the actual activities in chronological order]. My main focus was [the genuine purpose of this period]. During that time, I [name one or two concrete outputs that can be discussed or shown, if applicable]. I understand why this period is relevant to a hiring decision, and I prefer to explain it openly and precisely. The important point for me is that I am now ready to commit to [a realistic type of role and work arrangement]. I would be happy to describe the timeline in more detail and explain how my preparations connect with the requirements of this position.",
    "zh": "我在 2025 年 11 月完成英语课程以后，从 2025 年 12 月到【当前月份】主要在做【按时间顺序写出真实活动】。这段时间的主要目标是【真实原因】，期间完成了【可以解释或展示的 1—2 项具体成果；如无则不要编造】。我理解这段经历与招聘决定有关，因此希望公开、准确地解释，而不回避。现在我已经准备好投入【符合自身真实情况的岗位与工作安排】，也愿意进一步说明时间线，以及这些准备与岗位要求的关系。",
    "intent": "高风险履历空档：真实性、具体性、能否对应时间，不要把空档自动等同消极。",
    "note": "原手册采用旧履历。按实际时间线说明课程结束后的准备，以及 2026 年 7 月入职好未来。"
  },
  "Q10": {
    "en": "In three years, I would like to be a trusted engineer who understands the product, the team, and the consequences of technical decisions. In the first year, I would focus on learning the company's systems and delivering reliably with the team. After that, I would hope to take more ownership of complex features or services, improve engineering practices where there is a clear need, and help colleagues through knowledge sharing. I am interested in growing my impact, but I do not need a management title to feel successful. What matters more is whether the team can depend on my work and whether I keep learning. If this role is a good fit for both sides, I would prefer to build that progress over several years rather than move frequently.",
    "zh": "三年内，我希望成为真正理解产品、团队及技术决策影响、值得信任的工程师。第一年重点熟悉公司系统，与团队一起可靠交付；之后逐步承担更复杂的服务或功能，在确有必要时推动工程改进，并通过知识分享支持同事。我希望提高影响力，但不认为必须获得管理头衔才算成功。更重要的是团队能否信赖我的工作，我是否持续进步。如果彼此匹配，我愿意用几年时间积累成果，而不是频繁更换环境。",
    "intent": "判断长期规划和稳定性，是否追逐头衔或过度许诺。",
    "note": ""
  },
  "Q11": {
    "en": "I expect the biggest challenges to be communication, understanding local ways of working, and building relationships in a new environment. I would not assume that every team in Germany works in the same way. My first step would be to listen carefully, ask how the team makes decisions, and clarify expectations rather than guess. I would write down important agreements and raise risks early, especially when I am unsure. I also plan to continue developing my language skills and practical understanding of daily life. I have already made one structured investment in language learning through my 2025 course in New Zealand. I would treat relocation in the same way: prepare seriously, be open about what I do not know, and learn from colleagues without expecting special treatment.",
    "zh": "我预期最大的挑战会是沟通、理解新的工作方式以及在陌生环境中建立合作关系。我不会假设德国所有团队的工作方式都一样。入职后，我会先认真倾听，了解团队如何决策，并通过主动确认期望避免误解。对重要决定留好记录，对不确定的问题尽早提出。我也计划持续提升语言能力和日常生活适应能力。2025 年在新西兰参加英语课程，是我为国际化发展做过的一项系统投入。我会用类似方式看待赴德：认真准备，坦诚面对未知，向同事学习，而不是期待特殊照顾。",
    "intent": "对迁移难度是否现实、能否尊重差异、是否主动负责。",
    "note": "新西兰课程不等于已有德国工作经历；德语学习计划需根据真实情况调整。"
  },
  "Q12": {
    "en": "One example is the moderation-content management platform I worked on at Momo in 2024. The business needed a more consistent way to manage different kinds of problematic content and support similarity-based retrieval. I was involved from requirements and solution design through implementation, integration, and launch support. The work required cooperation among different stakeholders because the platform had to serve multiple scenarios. According to the project results documented in my CV, the overall solution improved identification accuracy and reduced manual review workload. What makes me proud is not just the reported numbers. It is that we turned an operational difficulty into a reusable system, and I could take responsibility across several stages of delivery. If we discuss the results in detail, I can distinguish what I personally implemented from what the wider team achieved.",
    "zh": "我印象很深的是 2024 年在陌陌参与的违规素材管理平台。当时业务需要更一致地管理不同类型的违规内容，并支持相似检索。我从需求和技术方案阶段参与到实现、联调和上线保障。因为平台要服务不同业务场景，工作涉及多方协调。根据简历记录，项目整体改善了违规内容识别效果并降低人工审核工作量。我最自豪的并不只是这些指标，而是团队把日常运营中的困难沉淀成可复用的系统，我也承担了多个交付环节的责任。如需进一步解释成果，我会明确区分自己直接实现的部分与团队共同达成的结果。",
    "intent": "是否会讲“问题—行动—结果”；能否客观归因，不抢占团队功劳。",
    "note": "35%/40%等为简历项目成果，须核实基线、口径、时段；不要说成个人独力创造。 如采用黑库案例，使用已核对的项目时间、个人职责与实际业务负载。"
  },
  "Q13": {
    "en": "A good example is the Momo moderation-content management project. My documented responsibilities included gathering requirements, writing a solution, organizing cross-team review, designing parts of the system, developing core functionality, and supporting testing and production launch. I tried to treat delivery as more than finishing my own code. I needed to understand what other teams expected, make interfaces and responsibilities clear, follow unresolved issues, and check whether the system continued to work after release. The result was a platform that could support standardized ingestion and retrieval for different scenarios. My main lesson was that ownership means staying accountable for the outcome, including communication and follow-up, not simply completing assigned tasks. I would bring that same mindset to a new team.",
    "zh": "陌陌违规素材管理项目能体现全流程责任感。简历记录了我参与需求调研、方案输出、跨部门评审、系统设计、核心开发以及测试和上线支持。我理解的交付不是“自己的代码写完了”就结束，还包括了解其他团队的期望、明确接口与职责、持续跟进遗留问题，并确认上线后系统是否稳定。最终，平台能够面向不同场景提供标准化的素材接入与检索服务。我最大的收获是，Ownership 并不只是完成分配的任务，而是愿意对沟通、跟进和最终效果负责。我希望把这种方式带到新团队。",
    "intent": "主人翁意识是否有完整闭环、如何定义完成、是否承担后果。",
    "note": "以 CV 为基础，准备具体任务管理方式、评审对象和验收依据。 如采用黑库案例，使用已核对的项目时间、个人职责与实际业务负载。"
  },
  "Q14": {
    "en": "At Momo, systems such as content moderation and intelligent customer service required coordination beyond the backend team. Product colleagues understood user and business needs, testing colleagues focused on quality, and algorithm-related teams had their own constraints. My role included translating requirements into implementable work, discussing interfaces, and following integration issues through to release. I learned that cross-functional collaboration improves when everyone can see the same goal and when assumptions are made explicit early. I try to explain dependencies in plain language rather than expect everyone to understand the backend details. If priorities conflict, I would bring the discussion back to user impact, delivery risk, and what we can realistically commit to. Good teamwork means making other people's work easier, not just defending my own solution.",
    "zh": "在陌陌，内容审核和智能客服等系统不可能只靠后端团队完成。产品同事理解用户与业务需求，测试同事关注质量，算法相关团队也有自己的限制。我参与把需求转换成可执行工作、讨论接口，并跟进联调问题直到发布。我发现，跨职能合作的关键是让大家看到共同目标，并及早说清隐含假设。我会尽量用非技术人员也能理解的语言解释依赖关系。如果优先级冲突，就把讨论拉回用户影响、交付风险以及真正能承诺的范围。好的协作不是只坚持自己的方案，而是帮助其他人更顺利地完成工作。",
    "intent": "跨团队沟通是否具体、是否有换位思考、能否拆解冲突。",
    "note": "补充一次真实的跨团队协作会议或沟通结果，现有简历只证明有相关职责，未记载具体事件。"
  },
  "Q15": {
    "en": "I would use a real case from [project and date], where a colleague and I disagreed about [the actual decision]. My first step was to understand the concern behind the other view, rather than treat the disagreement as a personal issue. I then suggested that we compare the options against shared criteria such as user impact, delivery risk, maintainability, and available evidence. We agreed to [the actual review, experiment, or decision process]. The final decision was [what really happened], and I supported it by [your actual action]. Looking back, the important lesson was that a disagreement can improve a solution when people stay respectful and make the trade-offs visible. I try to challenge ideas clearly, but I also remain willing to change my own view.",
    "zh": "我会选择【项目及时间】中的一次真实案例，当时我与同事对【具体决策】存在分歧。我先理解对方观点背后的顾虑，而不是把分歧个人化。随后建议双方依据用户影响、交付风险、可维护性及已有证据比较方案。我们最终采用【真实的评审、验证或决策过程】，结果是【真实结果】，我通过【自己的实际行动】支持最终决定。这次经历让我认识到，只要保持尊重并把取舍讲清楚，分歧就可能帮助团队做出更好的选择。我会清晰提出不同意见，也愿意在证据充分时改变自己的看法。",
    "intent": "尊重、证据导向、非对抗、是否可以接受并执行团队决策。",
    "note": "简历无具体冲突实例；必须填写真正发生的冲突、结果，不能虚构“争吵后和解”。"
  },
  "Q16": {
    "en": "My backend work often required discussions with product and operational colleagues, especially on systems supporting content moderation and customer service. A useful way to explain these systems is to start with the business consequence, not the internal architecture. For example, instead of listing service components, I would explain that an issue could delay the review of new content or make a workflow harder to change. I then separate what we know, what is uncertain, and which options are available. My goal is to help the other person make an informed decision about impact and priority. This approach has shaped how I prepare requirements and delivery discussions. For the interview, I would add [one actual conversation and its outcome] to show how the approach worked in practice.",
    "zh": "我的后端工作经常需要与产品和运营同事沟通，尤其是在内容审核和智能客服项目中。我认为解释复杂问题应先说业务后果，而不是先堆砌内部架构。例如，与其列举服务组件，不如先说明某个问题可能让内容审核变慢，或让流程调整更困难。然后区分已经确认的事实、尚不明确的部分，以及可选择的解决路径，帮助对方根据影响和优先级作出判断。这种方法影响了我讨论需求和交付问题的方式。正式面试中，我还会补充【一次真实沟通及结果】，证明这种方法在实际工作中如何奏效。",
    "intent": "沟通对象意识、简明表达、非技术沟通效果。",
    "note": "简历支持跨部门沟通，但未记载具体对话，务必补充真实例子。"
  },
  "Q17": {
    "en": "I would first ask what outcome the stakeholder needs and what deadline or business risk is driving the request. I would explain my own priorities in terms of impact, dependencies, and the consequences of delaying existing work. If there is a genuine conflict, I would propose options rather than simply say no: for example, a smaller first release, a change in scope, or a decision by the person responsible for the overall priority. I would document the agreed outcome so expectations remain clear. In my previous roles, I worked on services with both ongoing business requests and stability responsibilities, so I understand why these trade-offs matter. I want to be cooperative, but I also believe that promising work which cannot be delivered reliably creates more problems later.",
    "zh": "我会先了解业务方需要什么结果，以及是什么截止时间或业务风险驱动了这个请求。然后用影响范围、依赖关系和延后已有任务的后果解释自己的优先级。如果确实存在冲突，我会提出选择，而不是简单拒绝，例如先交付缩小范围的版本、调整需求范围，或请对整体优先级负责的人作决定。确定方案后会记录共识，保持预期清晰。过去的工作需要同时面对业务迭代和线上稳定性责任，所以我理解这类取舍的重要性。我愿意合作，但也认为承诺无法可靠交付的任务只会制造更多问题。",
    "intent": "有无影响力而非职位权力，能否在业务与工程风险中平衡。",
    "note": "情境题回答，面试官若要求真实过去案例须补充。"
  },
  "Q18": {
    "en": "I think trust is built through small, consistent behaviors. When joining a team, I would first understand the existing product, coding practices, release process, and how people prefer to communicate. I would ask questions rather than assume my previous way of working is always better. Then I would make realistic commitments, raise blockers early, and follow through on what I said I would deliver. I would also give credit to colleagues and make my work easy for others to review or maintain. In my previous role, I participated in code reviews, cross-team delivery, and supporting newer colleagues, which reinforced that reliability and respectful communication matter as much as individual output. I would aim to earn trust through actions before proposing large changes.",
    "zh": "我认为信任来自稳定、细小、可持续的行为。加入新团队后，我会先了解产品、代码规范、发布流程和大家习惯的沟通方式，不会假设以前的方法一定更好。之后，我会作出可兑现的承诺，尽早提出阻碍，并落实答应的事情。我也会认可同事的贡献，让自己的工作便于他人评审和维护。此前我参与过代码评审、跨团队交付和新人带教，这让我意识到可靠性与尊重沟通和个人产出同样重要。我希望先通过行动建立信任，再提出较大规模的改进建议。",
    "intent": "谦逊、责任感、协作方式与入职适应。",
    "note": "描述未来工作方法，不代表已在德国团队验证。"
  },
  "Q19": {
    "en": "In projects involving several teams, I have learned to treat a difficult deadline as a planning and communication problem, not only a reason to work longer hours. I first clarify what must be delivered and what can be deferred. Then I identify dependencies, agree on acceptance criteria, and make risks visible early. In my Momo work, I was involved in requirement reviews, scheduling, integration, and release support, which gave me practical exposure to this process. For a behavioral interview, I would describe [a real project deadline], the trade-off we made, and the result. The key principle is that I would rather negotiate scope honestly and protect essential quality than create a false sense of progress by promising everything.",
    "zh": "在多团队项目中，我逐渐认识到紧张期限首先是规划和沟通问题，而不只是延长工作时间。我会先确认必须交付什么、哪些内容可以延期，然后识别依赖关系，统一验收标准，并尽早暴露风险。在陌陌，我参与过需求评审、排期、联调和发布保障，对这一过程有实践认识。正式行为面试时，我会结合【真实紧迫项目】说明团队做了哪些取舍、最终效果如何。核心原则是诚实协商范围、保护必要质量，而不是答应所有需求造成虚假的进度安全感。",
    "intent": "压力下是否透明、是否重视质量、有没有可验证的具体例子。",
    "note": "履历未给出某次“紧急延期”的细节，应补充真实事件，不能虚构如期交付。"
  },
  "Q20": {
    "en": "My previous roles included production monitoring, issue investigation, and release support. When an incident occurs, I try to stay calm and separate immediate service recovery from the later investigation. The first priority is to understand user impact and communicate what is known. I would coordinate with the relevant owners, avoid risky changes without checks, and keep updates concise. Once the service is stable, I would help document the timeline, contributing factors, and preventive actions. I would not present incident response as a heroic individual effort; it depends on good teamwork. For an interview about a past incident, I would use [a real incident, date, impact, my actions, recovery outcome], rather than invent an outage that is not recorded in my CV.",
    "zh": "之前的工作包含生产监控、问题排查和发布支持。遇到故障时，我会保持冷静，将“立即恢复服务”与“事后深入调查”分开。首先确认用户影响并沟通已知事实，协调相关负责人，避免在没有检查的情况下贸然变更，持续用简洁的信息更新进展。恢复后，再参与整理时间线、原因和预防措施。我不会把事件响应描述成某个人的英雄行为，因为它依赖团队合作。正式回答历史故障题时，我会使用【真实故障、日期、影响、个人动作和恢复结果】，而不是编造简历中没有的重大事故。",
    "intent": "冷静、透明、协同、不推责；对事件真实性的敏感度。",
    "note": "有生产支持履历，但无明确单次故障；请本人补真实案例、影响和结果。"
  },
  "Q21": {
    "en": "One example I would discuss is [a genuine mistake that I personally made], during [project and period]. At first, I underestimated [the real assumption or gap]. The consequence was [the actual impact, without exaggeration]. Once I recognized it, I informed [the relevant person or team], helped correct the problem, and reviewed what had allowed it to happen. I then changed [a specific personal habit, checklist, test, or communication step]. The most important lesson for me was that professionalism does not mean never making mistakes. It means acknowledging them early, protecting others from avoidable impact, and changing the way I work. I would only use this answer after replacing the details with an event I can explain honestly under follow-up questions.",
    "zh": "我会选用【某项目、某时期本人真实犯过的错误】。起初，我低估了【真实假设或遗漏】，结果导致【真实影响，不夸张】。发现后，我及时告知【相关人员或团队】，参与修复，并复盘为什么会发生。之后，我改变了【具体习惯、检查表、测试环节或沟通动作】。这件事让我认识到，职业成熟并不是永远不犯错误，而是及时承认、尽量减少影响，并改变工作方法。只有把细节替换成我能够经得起追问的真实经历，我才会在正式面试中使用这个回答。",
    "intent": "是否敢于承担个人责任；反思是否转化为行动，不要“弱点包装成优点”。",
    "note": "严禁使用虚构的“完美失误”；该题必须本人提供可解释的真案例。"
  },
  "Q22": {
    "en": "I try not to respond defensively, even if the feedback is uncomfortable. I first make sure I understand the specific behavior or result the other person is referring to. I may ask for an example and clarify what improvement would look like. If the criticism is valid, I want to make a concrete change and then follow up to see whether it has helped. If I see the situation differently, I would explain my reasoning calmly, with facts, rather than argue about intentions. My experience with code reviews and cross-team delivery taught me that feedback can improve both the work and the relationship if it is handled with respect. For a personal example, I would describe [real feedback], what I changed, and what happened afterwards.",
    "zh": "即使反馈令人不舒服，我也会尽量避免防御性反应。首先确认对方指出的是哪项具体行为或结果，必要时请对方举例，并澄清希望我怎样改进。如果反馈成立，我会采取具体行动，之后再确认是否真正改善。如果我有不同理解，也会基于事实平静解释，而不是争论动机。代码评审和跨团队交付的经历让我认识到，只要处理得当，反馈既能改善工作，也能增强关系。正式面试时，我会补充【收到过的真实反馈、具体改进和后续结果】。",
    "intent": "可教练性、对批评的成熟反应、真实具体的改进。",
    "note": "简历未记录具体负面反馈，应准备真实案例；避免说“从未被批评”"
  },
  "Q23": {
    "en": "I think my strongest quality is end-to-end responsibility. I am most useful when I can understand a requirement, contribute to a practical solution, help deliver it, and stay engaged after release. In my Momo projects, I worked across design, implementation, integration, and production support. That experience made me more aware of how a technical decision affects colleagues and users later. I also value clear communication because a technically correct solution can still fail if expectations are not aligned. I would not claim to know every technology. My strength is being reliable, learning what the problem needs, and working with others to carry it through. I can support that with examples from the content-management and customer-service platforms on my CV.",
    "zh": "我认为自己最大的优势是端到端的责任意识。最能发挥作用的场景，是能够理解需求、参与可行方案、推动交付，并在上线后继续负责。在陌陌项目中，我参与设计、实施、联调和生产支持，因此更清楚技术决定如何在后续影响同事和用户。我也重视清晰沟通，因为技术上正确的方案，如果预期没有统一，仍然可能失败。我不认为自己无所不知，我更看重可靠、愿意学习和与团队一起把事情做完的能力。可以通过简历中的违规素材管理和客服平台案例来支撑这个优势。",
    "intent": "强项必须能用事实证明；适度自信，不夸夸其谈。",
    "note": "准备 1 条真实同事/主管反馈可加强说服力；勿编造评价。"
  },
  "Q24": {
    "en": "One area I have been working on is communicating complex engineering ideas more simply in English. My technical experience is stronger than my experience working in international English-speaking teams, and I do not want to hide that difference. I took an English-language certificate course in New Zealand in 2025 because I wanted to make a serious investment in this skill. I still need regular speaking practice, especially when I have to explain trade-offs quickly or respond to unexpected questions. My approach is to prepare concise explanations, confirm understanding, and ask for clarification rather than pretend I understood everything. I see this as a skill I can improve through consistent practice, not as a fixed limitation.",
    "zh": "我持续改进的一点，是用英语更简洁地解释复杂工程问题。我的技术经验比在国际英语团队中的实际协作经验更丰富，我不想掩盖这个差距。2025 年，我在新西兰参加了英语证书课程，正是希望系统提升这一能力。我仍需要持续练习口语，尤其是在需要快速解释取舍或回答突发问题时。我的方法是提前练习简洁表达，确认双方理解一致，并在没听清时主动请求澄清，而不是假装全部理解。我把它看作可以通过长期练习改善的技能。",
    "intent": "自我认知真实；弱点不致命；改进措施已经存在且可以持续。",
    "note": "若英语实际已很强可换为真实其他弱点；不要因为“标准答案”主动低估自己。"
  },
  "Q25": {
    "en": "My responsibilities at Momo included helping newer colleagues and participating in code reviews. I see mentoring as helping someone become more independent, rather than simply providing the answer. I would first understand what the person already knows, then explain the reason behind a decision, review their proposed solution, and give specific feedback. Where possible, I would let them own a manageable piece of work and remain available if they got stuck. This approach benefits the team because it spreads knowledge and reduces unnecessary dependence on one person. For this behavioral question, I would prepare [the real junior colleague's task, my specific guidance, and the observed outcome]. I would not take personal credit for the other person's work.",
    "zh": "在陌陌，我的职责包含新人带教和代码评审。我理解的辅导，是帮助新同事逐步独立，而不只是直接告诉答案。我会先了解对方已有能力，解释某种做法背后的原因，评审其方案并给出具体反馈。条件允许时，让对方拥有一块可控的任务，我在需要时提供支持。这样有助于团队知识扩散，减少对单个人的依赖。回答这类行为题时，我会补充【真实新同事的任务、自己的指导动作和可观察到的结果】，也不会把对方的成果说成自己的。",
    "intent": "合作和培养他人的能力，有无尊重和耐心。",
    "note": "简历支持“新人带教”，但无具体对象、成果；需补充可匿名真实案例。"
  },
  "Q26": {
    "en": "I believe initiative is most valuable when it solves a recurring problem rather than creating change for its own sake. In my work on Momo's content systems, I contributed to improving the framework, service observability, and the way different business scenarios could be connected to shared capabilities. The value of that work was not only feature delivery; it also made future changes easier to manage. In a behavioral interview, I would be specific about [which improvement I proposed myself], [why it had not been prioritized], and [the result after agreement with the team]. I would not claim every project improvement as my own initiative. What I want to demonstrate is that I notice friction, discuss a practical response with the right people, and follow through when a change is worth making.",
    "zh": "我认为主动性最有价值的时候，是解决反复出现的问题，而不是为了改变而改变。在陌陌内容系统中，我参与过工程框架、可观测性，以及不同业务场景复用公共能力的改进。这种工作不仅实现功能，也让后续变更更容易管理。正式行为面试时，我会明确说明【哪项改善是我主动提出】【此前为什么没有被优先处理】【与团队达成共识后产生了什么结果】。我不会把项目中的每项改进都归为个人主动提出。真正要证明的是：我能发现阻力，和合适的人讨论可行办法，并在值得做时推动到底。",
    "intent": "看是否自驱、影响他人而不越权，成果是否有价值。",
    "note": "主动提出的项目事项尚未见明确事实，需要候选人确认具体提案。"
  },
  "Q27": {
    "en": "I usually start with the business problem and the required outcome, rather than learning a tool in isolation. I identify the concepts I need, read the official documentation or trusted examples, and build a small test to understand the trade-offs. Then I check how the technology would fit the existing system, including reliability and operational cost. My work has expanded from Java backend engineering into AI-enabled applications, which required me to collaborate with colleagues in other specialties and learn new concepts. I try to be clear about what I have used in production and what I have only explored. After learning something useful, I would document the decision and share it with the team so that the knowledge is reusable.",
    "zh": "我通常先理解业务问题和预期结果，而不是孤立地学习某个工具。之后确认需要掌握的概念，阅读官方文档或可信案例，通过小型测试理解技术取舍，再看它如何融入现有系统，包括可靠性和运维成本。我的工作从 Java 后端延伸到 AI 应用，需要与其他专业的同事协作并学习新概念。我会清楚区分哪些技术已在生产环境使用，哪些只是学习或验证。掌握有价值的内容后，我愿意记录决策并与团队分享，让知识可以复用。",
    "intent": "学习方法可复制、边界感、不会以热词代替工程价值。",
    "note": "问到某项技术的真实熟练度必须根据本人项目使用深度回答，不夸大简历罗列的工具。"
  },
  "Q28": {
    "en": "I do not see speed and quality as completely opposite goals. The first step is to understand which risks really matter. For a customer-facing service, a small delay may be less costly than introducing an unreliable change, but not every feature needs the same level of process. I prefer to agree on acceptance criteria, identify critical dependencies, and protect essential testing and rollback options. In the Momo projects described in my CV, stable production operation was part of my responsibility, so I learned to think beyond the release date. If a deadline becomes unrealistic, I would make the trade-off explicit and suggest reducing scope rather than silently reducing quality. I would also revisit the decision after launch and correct any remaining debt.",
    "zh": "我不认为速度和质量完全对立，首先需要判断真正重要的风险。对面向用户的服务来说，延期一点可能比引入不可靠变更的代价更低，但不同功能也不必使用完全相同的流程。我倾向于提前统一验收标准、识别关键依赖，并保护必要的测试和回滚安排。在简历所述陌陌项目中，生产环境稳定性是我的责任之一，因此我逐渐学会不只看上线日期。如果期限不现实，我会明确说明取舍，建议缩小范围，而不是暗中牺牲质量；上线后也会继续处理遗留的技术债务。",
    "intent": "合理风险判断、坦诚沟通、不会一味“加班解决”。",
    "note": "找一项真实的交付取舍作为 STAR 例证。"
  },
  "Q29": {
    "en": "I think it is important to distinguish ownership of a task from ownership of the overall result. For example, my CV describes outcomes for Momo projects, including improvements in review efficiency and operating performance. These were project-level outcomes. I can explain which parts I personally designed or implemented and which depended on product colleagues, algorithm specialists, testers, and operations teams. I prefer to use phrases such as 'the team achieved' for collective results and 'I was responsible for' when describing my own work. This is not about reducing my contribution. It makes the story more credible and helps a future employer understand how I work in a team. If an interviewer asks for the calculation behind a metric, I would check the original measurement rather than guess.",
    "zh": "我认为要区分“自己负责某项任务”与“整个项目取得的成果”。例如，简历中列出了陌陌项目在审核效率和运行表现方面的改善，但它们属于项目层面的成果。我可以解释哪些部分由自己设计或实现，哪些还依赖产品、算法、测试和运维团队。描述团队成果时，我倾向于使用“我们团队实现了”，描述个人责任时使用“我负责了”。这不是淡化个人贡献，而是让故事更可信，让未来雇主了解自己在团队中的工作方式。若面试官追问指标如何计算，我会核对原始统计口径，而不是猜测。",
    "intent": "职业诚信、团队意识、可验证的个人贡献。",
    "note": "原手册所列 35% 等百分比待核验。说明指标时准备来源、基线、时段和统计口径，并区分系统成果与个人贡献。"
  },
  "Q30": {
    "en": "I would start by assuming that different communication styles are not automatically better or worse. Some people prefer direct discussion, while others want written context before a meeting. I would ask what helps the team work effectively and adapt where possible. If a message felt too direct or unclear, I would focus on the content and verify the expectation instead of reacting emotionally. I also try to make my own communication specific: what the issue is, what decision is needed, who owns the next step, and when we should follow up. My past work involved coordinating across several functions, so I know how easily misunderstandings can affect delivery. In a new international team, I would be willing to learn these habits deliberately.",
    "zh": "我会先理解不同沟通方式并没有绝对高下之分。有些人喜欢直接讨论，有些人更希望会前获得书面背景。我会了解怎样才能帮助团队更高效协作，并尽量调整。如果某句话显得过于直接或不够清楚，我会先关注内容、确认真实期望，而不是情绪化地回应。我也努力让自己的表达具体：问题是什么、需要做什么决定、谁负责下一步、何时跟进。以往的跨职能工作让我知道误解很容易影响交付。在新的国际团队，我愿意主动学习适合团队的合作习惯。",
    "intent": "尊重差异、心理安全、清楚但不刻板的沟通。",
    "note": "不能虚构曾在欧洲团队工作；用意愿和具体行为回答。"
  },
  "Q31": {
    "en": "I am comfortable discussing familiar technical work in English to the extent that I have practised it, but I also recognize that an international workplace will challenge me in new ways. I completed a New Zealand Certificate in English Language Level 5 course in 2025, which shows I made a deliberate effort to improve. I prefer to be accurate rather than call myself fully fluent without evidence. In meetings, I would prepare key points, use clear sentences, and ask for clarification if I missed an important detail. After a discussion, I can summarize decisions in writing to avoid misunderstandings. I am motivated to keep improving through regular use. I would welcome the chance to demonstrate my actual level through this interview rather than rely only on a certificate.",
    "zh": "在已经练习过的熟悉技术内容上，我能够使用英语进行一定程度的沟通，但我也明白国际工作场景会带来新的挑战。2025 年，我完成了新西兰英语语言证书 Level 5 课程，说明自己曾有意识地提升这一技能。我更愿意准确描述能力，而不是没有依据地说自己完全流利。开会时，我会准备要点、使用清晰简洁的表达，遗漏重要信息时主动请求澄清，并在会后用书面方式总结决定，减少误解。我希望通过持续使用继续提升，也愿意直接在面试中展示实际水平，而不仅靠证书证明。",
    "intent": "实际口语是否符合岗位、坦诚度、能否借助澄清机制维持有效合作。",
    "note": "课程级别不等于某项 CEFR 能力；候选人需根据真实英语表现修改“comfortable”。"
  },
  "Q32": {
    "en": "My immediate professional communication focus is English, and I would apply only to roles where my current language ability matches the job requirements. My German level is currently [state the actual level honestly]. My plan is [describe an existing and realistic learning schedule]. I understand that daily life and some workplace situations may require German even if the engineering team uses English. I would not assume that all German companies are English-speaking. Before joining, I would want to confirm the language used in meetings, documentation, on-call communication, and cross-team work. I am prepared to keep learning, but I would be transparent about what I can and cannot do today so that the team can make a fair hiring decision.",
    "zh": "我目前的主要专业沟通语言是英语，也只会申请语言要求与当前能力相匹配的岗位。我目前的德语水平是【如实填写】，学习计划为【已有且可执行的安排】。我理解即使工程团队使用英语，生活和部分工作场景也可能需要德语。我不会假设德国所有公司都能只用英语工作。正式加入前，我希望确认会议、文档、值班沟通和跨团队合作使用何种语言。我愿意持续学习，也会坦诚说明目前能做到和暂时做不到的事情，让团队作出公平判断。",
    "intent": "语言现实性与诚实度；能否区分“工作语言”和“生活语言”。",
    "note": "简历没有任何德语证书或能力信息，必须填写真实等级；不要承诺已经达到 B1。"
  },
  "Q33": {
    "en": "I would like to understand the responsibilities, location, and overall compensation structure before giving a final salary expectation. Based on a comparable position and my experience, my target would be [a researched gross annual EUR range], but I am open to a constructive discussion about the full package and the role. My earliest realistic start date would be [date], subject to the necessary employment and immigration procedures. I am currently based in China and would need to relocate. I would be transparent about the documents and steps required and would not promise an arrival date before it is feasible. I am genuinely interested in finding a sustainable agreement for both sides rather than making a commitment that later becomes difficult to meet.",
    "zh": "在给出最终薪资期望前，我希望先了解岗位职责、工作地点及整体薪酬结构。根据同类岗位和个人经验，我的目标是【研究后填写税前年薪欧元区间】，同时愿意结合完整待遇和岗位要求讨论。最早可行的入职日期是【真实日期】，并取决于必要的雇佣和入境手续。目前我在中国，需要跨国搬迁。我会清楚说明需要哪些文件和步骤，不会在无法保证的情况下承诺到岗日期。我更希望双方达成可持续的约定，而不是先作出之后难以兑现的承诺。",
    "intent": "现实薪资预期、是否理解税前年薪口径、跨国入职可行性。",
    "note": "中文简历 20k–30k 是中国期望月薪，不能直接作为德国薪资依据；未提供签证状态、起薪日期，不得代填。"
  },
  "Q34": {
    "en": "Yes, thank you. I have three questions that would help me understand whether I could contribute effectively. First, what would successful performance look like for this person during the first three to six months? Second, how does the team usually collaborate across engineering, product, and other functions, especially when priorities change? Third, what is the normal onboarding process for someone joining from another country, including the language used in everyday engineering work? I would also be happy to hear what challenge made the team decide to hire for this position now. These questions matter to me because I want to assess the role seriously and understand how I can become productive and reliable, rather than focus only on the job title.",
    "zh": "有的，谢谢。我有三个问题，能够帮助我判断自己怎样更有效地贡献。第一，这个岗位在入职前三到六个月怎样定义成功？第二，工程、产品和其他职能团队通常如何协作，特别是在优先级变化时？第三，对于从国外加入的员工，通常有哪些入职支持，工程团队日常使用什么语言？我也想了解团队为什么在这个时间点招聘这个岗位。这些问题对我很重要，因为我希望认真评估工作内容，弄清怎样尽快成为可靠的团队成员，而不只关注职位名称。",
    "intent": "提问是否针对岗位、显示责任感和准备程度；不在首轮只问假期和福利。",
    "note": "若公司官网已有明确回答，不要重复问；选择 2—3 题并与实际 JD 匹配。"
  },
  "Q35": {
    "en": "Thank you for the conversation. I would like to leave you with one point: I see my value not only in developing backend features, but in taking responsibility for how those features are delivered and maintained. My work at Qunar and Momo gave me experience in business-critical services, collaboration, and production support. I also made a conscious investment in English learning because I want to be better prepared for international work. I know that adapting to a new team and country will take effort, and I do not expect everything to be easy. If my background matches what your team needs, I would be motivated to contribute consistently, learn quickly, and build trust over time. I would appreciate hearing about the next steps and any areas you would like me to clarify.",
    "zh": "感谢这次交流。最后我想强调一点：我的价值不仅在于开发后端功能，也在于关注这些功能如何可靠交付和持续维护。在去哪儿和陌陌的工作，让我积累了业务关键服务、团队协作与线上支持的经验。我也有意识地投入英语学习，希望更好地为国际工作做准备。我知道适应新国家和团队需要努力，并不期待一切都很轻松。如果我的背景符合团队需要，我愿意持续贡献、快速学习，并通过长期表现建立信任。也希望了解下一步安排，以及是否还有需要我进一步说明的地方。",
    "intent": "结束时是否有重点、不夸大、不自我否定、礼貌询问下一步。",
    "note": "结束陈述应控制在 45—60 秒，避免复述整个 CV。 结合最新履历补充好未来的 AI 口语对练经历。"
  }
};

const practiceDrafts = {
  E01: ['I joined TAL in July 2026 and work on an AI speaking practice product. My reason for exploring this opportunity now is [your actual reason]. I would like my next move to support my long-term career goals.', '我于 2026 年 7 月入职好未来，目前参与 AI 口语对练项目。现在考虑这个机会的原因是【真实原因】。我希望下一步与长期职业规划一致。'],
  E02: ['After completing my English course in New Zealand, I returned to China because [your actual reason]. I later joined TAL and continued working on AI applications.', '在新西兰完成英语课程后，我因为【真实原因】回到中国。后来我入职好未来，继续做 AI 应用开发。'],
  E03: ['Studying in New Zealand helped me improve my English. For my next role, Germany appeals to me because [specific reason linked to the role and your plans].', '在新西兰学习帮助我提升了英语。下一份工作考虑德国，是因为【与岗位和个人规划相关的具体原因】。'],
  E04: ['I am looking for a role where I can take responsibility for backend services and work closely with the team. What interests me about this role is [detail from the job description].', '我希望负责后端服务，并与团队紧密协作。这个岗位吸引我的一点是【职位描述中的具体内容】。'],
  E05: ['I do not currently hold a German work permit. I would like to clarify what documentation or support the company can provide and how the process would affect my start date.', '我目前没有德国工作许可，希望了解公司能提供哪些材料或支持，以及办理流程对到岗时间的影响。'],
  E06: ['I have obtained a ZAB Statement of Comparability for my software engineering degree. I can provide the document if needed.', '我的软件工程学位已取得 ZAB 学历评估文件，如有需要我可以提供。'],
  E07: ['My preference is [your actual preference]. I would look at the scope of the role, the responsibilities, and the opportunities to develop before deciding.', '我的真实意向是【填写你的接受范围】。做决定前，我会了解岗位范围、职责和发展机会。'],
  E08: ['I am open to different cities in Germany. I would like to understand the office location and on-site expectations before confirming a relocation plan.', '我接受德国不同城市的机会。确认搬迁计划之前，我想先了解办公地点和到岗要求。'],
  E09: ['I work well in a team that [your actual preference]. For example, [one concrete example from your experience].', '我更适应【真实偏好】的团队。例如，【一个你亲历的具体例子】。'],
  E10: ['I work on the backend of an AI English speaking practice product at TAL. The system supports real-time voice conversations. My work involves coordinating the Java and Python services, integrating AI models, and handling fallback when a model is unavailable.', '我在好未来负责 AI 英语口语对练的后端工作。系统支持实时语音对话。我的工作涉及 Java 与 Python 服务协作、AI 模型接入，以及模型不可用时的降级处理。']
};

for (const [id, [en, zh]] of Object.entries(practiceDrafts)) {
  answers[id] = { en, zh, draft: true, note: '练习稿。面试前确认措辞及个人情况，并补全括号内信息。' };
}

const routes = {
  Q01: [['提到陌陌工作经历', 'Q07', 'Q12'], ['提到新西兰英语学习', 'Q08', 'Q31'], ['提到好未来的 AI 项目', 'E10', 'Q06', 'E01'], ['提到赴德长期发展', 'Q03', 'Q10', 'Q33']],
  Q03: [['提到心仪的岗位或公司', 'Q04', 'Q05'], ['提到英语、德语或学历准备', 'Q31', 'Q32', 'E06'], ['提到为何选择德国而非新西兰', 'E02', 'E03'], ['提到搬迁和到岗计划', 'Q11', 'Q33', 'E05', 'E08']],
  Q07: [['提到离职后去新西兰学习', 'Q08', 'Q09']],
  Q08: [['提到海外生活或英语实践', 'Q11', 'Q31'], ['提到结束学习后回国', 'E02', 'Q09']],
  Q09: [['提到自学 AI 与个人项目', 'Q27', 'Q06'], ['提到入职好未来', 'E10', 'E01']],
  Q12: [['说到自己独立负责黑库后端', 'Q13', 'Q23'], ['提到前端、算法和业务方的配合', 'Q14', 'Q16'], ['提到业务负载变化或团队成果', 'Q29'], ['提到重构原因和方案选择', 'Q26', 'Q28']],
  Q13: [['提到交付期限或技术取舍', 'Q19', 'Q28'], ['提到验收和成果归属', 'Q29']],
  Q14: [['提到优先级冲突或交付延误', 'Q15', 'Q17', 'Q19']],
  Q20: [['提到向业务方解释故障', 'Q16'], ['提到自己的失误与复盘', 'Q21', 'Q28']],
  Q33: [['提到工作许可或学历材料', 'E05', 'E06'], ['提到可搬迁的城市范围', 'E08']],
  E10: [['提到后端和 AI 模型如何配合', 'Q06', 'Q14'], ['提到实时语音和模型降级', 'Q27', 'Q28']]
};
