// 题目和归类来自「分析德国人力资源文件」会话。关联供练习时跳转。
const bank = {
  "themes": [
    {
      "id": "01",
      "en": "Personal & Professional Profile",
      "zh": "个人背景与职业定位"
    },
    {
      "id": "02",
      "en": "Career Motivation & Development",
      "zh": "求职动机与职业发展"
    },
    {
      "id": "03",
      "en": "Project Experience & Ownership",
      "zh": "项目经验与工程责任"
    },
    {
      "id": "04",
      "en": "Teamwork & Communication",
      "zh": "团队协作与沟通"
    },
    {
      "id": "05",
      "en": "Pressure, Failure & Self-awareness",
      "zh": "压力、失败与自我认知"
    },
    {
      "id": "06",
      "en": "Language & Employment Conditions",
      "zh": "语言能力与录用条件"
    },
    {
      "id": "07",
      "en": "Closing & Candidate Questions",
      "zh": "反问与面试收尾"
    }
  ],
  "qs": [
    {
      "id": "Q01",
      "theme": "01",
      "topic": "Self-Introduction",
      "en": "Could you introduce yourself and tell me what brings you to this role?",
      "zh": "请介绍一下自己，并说明为什么申请这个岗位。",
      "follow": [
        {
          "en": "What part of your experience is most relevant to this position?",
          "zh": "你哪一段经历与这个岗位最相关？"
        },
        {
          "en": "How would your former colleagues describe your working style?",
          "zh": "以前的同事会怎样评价你的工作方式？"
        },
        {
          "id": "Q01-education",
          "en": "Could you tell me about your educational background?",
          "zh": "能介绍一下你的学历和专业背景吗？",
          "answer": {
            "en": "I graduated from the University of Science and Technology Liaoning in 2020 with a bachelor’s degree in software engineering. I also have a Statement of Comparability for my degree from Germany’s Central Office for Foreign Education (ZAB).",
            "zh": "我于 2020 年毕业于辽宁科技大学，获得软件工程专业学士学位。我也已取得德国中央外国教育办公室（ZAB）出具的学历评估证明。"
          }
        }
      ],
      "links": [
        "Q02",
        "Q05",
        "Q23",
        "Q12"
      ]
    },
    {
      "id": "Q02",
      "theme": "01",
      "topic": "Career History",
      "en": "Walk me through the key decisions in your career so far.",
      "zh": "介绍一下你职业生涯中的主要选择。",
      "follow": [
        {
          "en": "Why did you choose Qunar after your first job?",
          "zh": "第一份工作结束后，为什么选择去哪儿？"
        },
        {
          "en": "Which career move taught you the most?",
          "zh": "哪一次职业变动让你学到了最多的东西？"
        }
      ],
      "links": [
        "Q07",
        "Q08",
        "Q09",
        "Q10"
      ]
    },
    {
      "id": "Q05",
      "theme": "01",
      "topic": "Role Fit",
      "en": "What makes you a strong fit for a senior backend or AI application engineering role?",
      "zh": "为什么你适合高级后端工程师或 AI 应用开发岗位？",
      "follow": [
        {
          "en": "What would you contribute in your first three months?",
          "zh": "入职前三个月，你能够为团队贡献什么？"
        },
        {
          "en": "How is your AI application experience different from model research?",
          "zh": "你的 AI 应用开发经验与 AI 模型研究有什么区别？"
        }
      ],
      "links": [
        "Q27",
        "Q24",
        "Q12"
      ]
    },
    {
      "id": "Q06",
      "theme": "01",
      "topic": "Role Fit",
      "en": "How do you position yourself between Java backend engineering and AI applications?",
      "zh": "你如何定位 Java 后端开发和 AI 应用开发这两个方向？",
      "follow": [
        {
          "en": "Would you accept a purely backend role?",
          "zh": "你愿意接受纯后端开发岗位吗？"
        },
        {
          "en": "What do you still need to learn in AI engineering?",
          "zh": "在 AI 工程领域，你还需要学习什么？"
        }
      ],
      "links": [
        "Q27",
        "Q24",
        "Q12"
      ]
    },
    {
      "id": "Q23",
      "theme": "01",
      "topic": "Professional Strengths",
      "en": "What is your greatest professional strength?",
      "zh": "你最大的职业优势是什么？",
      "follow": [
        {
          "en": "What evidence would your manager give for that strength?",
          "zh": "你的主管能够提供什么事实证明你的优势？"
        },
        {
          "en": "What is the downside of being strongly ownership-driven?",
          "zh": "过于强调主人翁意识可能有什么缺点？"
        }
      ],
      "links": [
        "Q13",
        "Q22",
        "Q24"
      ]
    },
    {
      "id": "Q07",
      "theme": "02",
      "topic": "Reasons for Leaving",
      "en": "Why did you leave Momo in June 2025?",
      "zh": "为什么在 2025 年 6 月离开陌陌？",
      "follow": [
        {
          "en": "Was the departure voluntary?",
          "zh": "是主动离职的吗？"
        },
        {
          "en": "Would your former manager provide a reference?",
          "zh": "你以前的主管是否愿意提供工作推荐或证明？"
        }
      ],
      "links": [
        "Q08",
        "Q03",
        "Q10"
      ]
    },
    {
      "id": "Q08",
      "theme": "02",
      "topic": "Study Abroad",
      "en": "Why did you decide to study English in New Zealand after leaving your job?",
      "zh": "为什么离职后选择去新西兰学习英语？",
      "follow": [
        {
          "en": "What did you improve most during the course?",
          "zh": "在课程期间，你在哪方面进步最大？"
        },
        {
          "en": "Can you describe a conversation in English that challenged you?",
          "zh": "能否描述一次让你感到有挑战的英文交流经历？"
        }
      ],
      "links": [
        "Q31",
        "Q24",
        "Q11"
      ]
    },
    {
      "id": "Q09",
      "theme": "02",
      "topic": "Career Transition",
      "en": "What have you been doing since your English course ended in November 2025?",
      "zh": "2025 年 11 月英语课程结束后，你一直在做什么？",
      "follow": [
        {
          "en": "Did you work on any personal or freelance projects?",
          "zh": "是否开展过个人项目或自由职业项目？"
        },
        {
          "en": "Why did the job search take this long?",
          "zh": "为什么求职花费了这么长时间？"
        }
      ],
      "links": [
        "Q27",
        "Q06",
        "Q02"
      ],
      "note": "Use your actual career timeline to explain the transition and your subsequent start at TAL Education Group."
    },
    {
      "id": "Q03",
      "theme": "02",
      "topic": "Why Germany",
      "en": "Why do you want to build your career in Germany?",
      "zh": "为什么希望在德国发展自己的职业生涯？",
      "follow": [
        {
          "en": "What have you done to prepare for life and work in Germany?",
          "zh": "你为在德国生活和工作做了哪些准备？"
        },
        {
          "en": "What would make you stay in Germany for the long term?",
          "zh": "什么因素会让你长期留在德国？"
        }
      ],
      "links": [
        "Q11",
        "Q32",
        "Q33",
        "Q10"
      ]
    },
    {
      "id": "Q04",
      "theme": "02",
      "topic": "Company and Role Motivation",
      "en": "Why are you interested in our company and this particular position?",
      "zh": "为什么对我们公司及这个具体岗位感兴趣？",
      "follow": [
        {
          "en": "Which of our products caught your attention?",
          "zh": "我们的哪一款产品吸引了你的注意？"
        },
        {
          "en": "What do you know about the challenges of this role?",
          "zh": "你对这个岗位面临的挑战有什么了解？"
        }
      ],
      "links": [
        "Q05",
        "Q34"
      ]
    },
    {
      "id": "Q10",
      "theme": "02",
      "topic": "Career Plans",
      "en": "Where do you see yourself in three years?",
      "zh": "你希望三年后达到什么样的职业状态？",
      "follow": [
        {
          "en": "Do you want to become a team lead?",
          "zh": "你希望成为团队负责人吗？"
        },
        {
          "en": "How do you define professional success?",
          "zh": "你如何定义职业上的成功？"
        }
      ],
      "links": [
        "Q23",
        "Q25",
        "Q27"
      ]
    },
    {
      "id": "Q11",
      "theme": "02",
      "topic": "International Work Challenges",
      "en": "What challenges do you expect when moving to Germany, and how would you manage them?",
      "zh": "你预计去德国工作会遇到哪些挑战？如何应对？",
      "follow": [
        {
          "en": "Have you ever lived outside China before?",
          "zh": "以前是否在中国之外生活过？"
        },
        {
          "en": "How would you handle a misunderstanding at work?",
          "zh": "如何处理工作中出现的沟通误解？"
        }
      ],
      "links": [
        "Q08",
        "Q30",
        "Q31",
        "Q32"
      ]
    },
    {
      "id": "Q12",
      "theme": "03",
      "topic": "Flagship Project",
      "en": "Tell me about a project you are especially proud of.",
      "zh": "介绍一个你特别自豪的项目。",
      "follow": [
        {
          "en": "What exactly was your personal contribution?",
          "zh": "你个人具体贡献了什么？"
        },
        {
          "en": "How were the project results measured?",
          "zh": "项目成果是怎样衡量的？"
        }
      ],
      "links": [
        "Q13",
        "Q29",
        "Q14",
        "Q20"
      ]
    },
    {
      "id": "Q13",
      "theme": "03",
      "topic": "End-to-End Ownership",
      "en": "Tell me about a time you took ownership from start to finish.",
      "zh": "讲述一次你从头到尾负责项目交付的经历。",
      "follow": [
        {
          "en": "Which part was most difficult for you?",
          "zh": "哪个部分对你来说最困难？"
        },
        {
          "en": "How did you know the project was successfully delivered?",
          "zh": "你怎样判断项目已经成功交付？"
        }
      ],
      "links": [
        "Q12",
        "Q19",
        "Q28"
      ]
    },
    {
      "id": "Q26",
      "theme": "03",
      "topic": "Initiative",
      "en": "Tell me about a time you showed initiative without being asked.",
      "zh": "讲述一次没有别人要求，但你主动推动改善的经历。",
      "follow": [
        {
          "en": "What did you do before proposing the change?",
          "zh": "提出改进建议之前，你做了什么准备？"
        },
        {
          "en": "How did you persuade others it was worth doing?",
          "zh": "你怎样说服别人这项改进值得实施？"
        }
      ],
      "links": [
        "Q15",
        "Q17",
        "Q28"
      ]
    },
    {
      "id": "Q27",
      "theme": "03",
      "topic": "Learning Ability",
      "en": "How do you learn a new technology when your team needs it?",
      "zh": "当团队需要使用一项新技术时，你怎样学习？",
      "follow": [
        {
          "en": "What was the last new technology you learned?",
          "zh": "最近学习的一项新技术是什么？"
        },
        {
          "en": "How do you decide a tool is not suitable?",
          "zh": "怎样判断某项工具不适合当前项目？"
        }
      ],
      "links": [
        "Q06",
        "Q09",
        "Q28"
      ]
    },
    {
      "id": "Q28",
      "theme": "03",
      "topic": "Engineering Trade-offs",
      "en": "How do you balance speed, quality, and business needs?",
      "zh": "你如何平衡开发速度、工程质量和业务需求？",
      "follow": [
        {
          "en": "Can you give a concrete trade-off you made?",
          "zh": "能否举出一次具体的工程取舍？"
        },
        {
          "en": "What would you never compromise on?",
          "zh": "哪些方面是你绝不会妥协的？"
        }
      ],
      "links": [
        "Q17",
        "Q19",
        "Q20"
      ]
    },
    {
      "id": "Q29",
      "theme": "03",
      "topic": "Individual Contribution",
      "en": "How do you distinguish your own contribution from the team's success?",
      "zh": "你怎样区分个人贡献与团队整体成果？",
      "follow": [
        {
          "en": "Who measured the reported 35% improvement?",
          "zh": "简历中提到的 35% 改善是由谁衡量的？"
        },
        {
          "en": "Which modules did you own personally?",
          "zh": "哪些模块是你个人负责的？"
        }
      ],
      "links": [
        "Q12",
        "Q13",
        "Q28"
      ],
      "note": "The handbook follow-up cites an unverified 35% figure. Practice with verified metrics and explain how they were measured."
    },
    {
      "id": "Q14",
      "theme": "04",
      "topic": "Cross-Functional Collaboration",
      "en": "Describe a time you worked successfully with people from different functions.",
      "zh": "描述一次成功的跨职能团队协作经历。",
      "follow": [
        {
          "en": "Who were the key stakeholders?",
          "zh": "当时主要涉及哪些相关人员或团队？"
        },
        {
          "en": "What did you do when one team delayed the work?",
          "zh": "当其中一个团队延误工作时，你是如何处理的？"
        }
      ],
      "links": [
        "Q16",
        "Q17",
        "Q19"
      ]
    },
    {
      "id": "Q15",
      "theme": "04",
      "topic": "Conflict and Disagreement",
      "en": "Tell me about a disagreement with a colleague. How did you resolve it?",
      "zh": "讲述一次你与同事产生分歧，并解决问题的经历。",
      "follow": [
        {
          "en": "What if your colleague still disagreed?",
          "zh": "如果你的同事仍然不同意你的方案怎么办？"
        },
        {
          "en": "Was your original idea selected?",
          "zh": "最终采用的是你最初提出的方案吗？"
        }
      ],
      "links": [
        "Q17",
        "Q22",
        "Q30"
      ]
    },
    {
      "id": "Q16",
      "theme": "04",
      "topic": "Communicating with Nontechnical Audiences",
      "en": "Tell me about a time you explained a complex issue to a non-technical colleague.",
      "zh": "讲述一次你向非技术同事解释复杂问题的经历。",
      "follow": [
        {
          "en": "Can you give an example of the words you used?",
          "zh": "能否举例说明你当时使用了怎样的表达？"
        },
        {
          "en": "How did you check whether they understood?",
          "zh": "你怎样确认对方真正理解了？"
        }
      ],
      "links": [
        "Q14",
        "Q20",
        "Q31"
      ]
    },
    {
      "id": "Q17",
      "theme": "04",
      "topic": "Stakeholders and Priorities",
      "en": "What would you do if a stakeholder disagreed with your priorities?",
      "zh": "如果业务方不同意你的工作优先级，你会怎么办？",
      "follow": [
        {
          "en": "What if the stakeholder was more senior than you?",
          "zh": "如果对方的职级比你更高呢？"
        },
        {
          "en": "How would you communicate a rejected request?",
          "zh": "如果不能接受对方的需求，你会如何沟通？"
        }
      ],
      "links": [
        "Q15",
        "Q19",
        "Q28"
      ]
    },
    {
      "id": "Q18",
      "theme": "04",
      "topic": "Building Team Trust",
      "en": "How do you build trust with a new team?",
      "zh": "你如何在新团队中建立信任？",
      "follow": [
        {
          "en": "How would you handle a mistake in your first month?",
          "zh": "如果入职第一个月就犯了错误，你会怎么办？"
        },
        {
          "en": "When would you start suggesting process changes?",
          "zh": "你会在什么时候开始提出流程改进建议？"
        }
      ],
      "links": [
        "Q05",
        "Q21",
        "Q26"
      ]
    },
    {
      "id": "Q25",
      "theme": "04",
      "topic": "Mentoring and Supporting Colleagues",
      "en": "Tell me about a time you helped a junior colleague.",
      "zh": "讲述一次你帮助初级工程师或新同事的经历。",
      "follow": [
        {
          "en": "How did you know the colleague had improved?",
          "zh": "你怎样判断这位同事取得了进步？"
        },
        {
          "en": "How would you coach someone who keeps making the same mistake?",
          "zh": "如果对方不断重复同一个错误，你会如何指导？"
        }
      ],
      "links": [
        "Q10",
        "Q18",
        "Q22"
      ]
    },
    {
      "id": "Q30",
      "theme": "04",
      "topic": "Cross-Cultural Communication",
      "en": "How would you work with colleagues who communicate differently from you?",
      "zh": "你如何与沟通风格不同的同事合作？",
      "follow": [
        {
          "en": "What if a colleague gives very direct negative feedback?",
          "zh": "如果同事非常直接地给出负面反馈怎么办？"
        },
        {
          "en": "How would you disagree respectfully in a meeting?",
          "zh": "如何在会议中尊重地表达反对意见？"
        }
      ],
      "links": [
        "Q11",
        "Q15",
        "Q22",
        "Q31"
      ]
    },
    {
      "id": "Q19",
      "theme": "05",
      "topic": "Delivery Pressure",
      "en": "Describe a time you faced a difficult deadline.",
      "zh": "讲述一次面对紧迫交付期限的经历。",
      "follow": [
        {
          "en": "What did you personally deprioritize?",
          "zh": "你个人决定降低了哪些任务的优先级？"
        },
        {
          "en": "Did the project miss the deadline?",
          "zh": "项目最终是否延期？"
        }
      ],
      "links": [
        "Q17",
        "Q28",
        "Q14"
      ]
    },
    {
      "id": "Q20",
      "theme": "05",
      "topic": "Production Incidents",
      "en": "Tell me about a production issue you handled. How did you behave under pressure?",
      "zh": "讲述一次你处理生产环境问题的经历，你在压力下如何应对？",
      "follow": [
        {
          "en": "What mistake did your team make during the incident?",
          "zh": "在这次故障中，你们团队犯了什么错误？"
        },
        {
          "en": "How did you communicate with non-technical stakeholders?",
          "zh": "你如何与非技术相关人员沟通？"
        }
      ],
      "links": [
        "Q16",
        "Q21",
        "Q28"
      ]
    },
    {
      "id": "Q21",
      "theme": "05",
      "topic": "Personal Mistakes and Reflection",
      "en": "Tell me about a mistake you made and what you learned.",
      "zh": "讲述一次你犯过的错误，以及从中学到了什么。",
      "follow": [
        {
          "en": "How did your manager react?",
          "zh": "你的主管当时有什么反应？"
        },
        {
          "en": "What would you do differently today?",
          "zh": "如果现在重新面对这个问题，你会有什么不同做法？"
        }
      ],
      "links": [
        "Q20",
        "Q22",
        "Q24"
      ]
    },
    {
      "id": "Q22",
      "theme": "05",
      "topic": "Receiving Feedback",
      "en": "How do you respond when someone gives you critical feedback?",
      "zh": "当别人对你提出批评时，你如何应对？",
      "follow": [
        {
          "en": "What was the hardest feedback you ever received?",
          "zh": "你收到过最难以接受的反馈是什么？"
        },
        {
          "en": "Did you ever disagree with your manager’s feedback?",
          "zh": "你是否曾经不同意主管给出的反馈？"
        }
      ],
      "links": [
        "Q15",
        "Q21",
        "Q30"
      ]
    },
    {
      "id": "Q24",
      "theme": "05",
      "topic": "Weaknesses and Continuous Improvement",
      "en": "What is one weakness you are actively improving?",
      "zh": "你目前正在改善的一项弱点是什么？",
      "follow": [
        {
          "en": "How comfortable are you speaking English in daily meetings?",
          "zh": "你对在日常会议中使用英语有多大信心？"
        },
        {
          "en": "What if you do not understand your manager’s question?",
          "zh": "如果你没有理解主管的问题怎么办？"
        }
      ],
      "links": [
        "Q23",
        "Q31",
        "Q27"
      ]
    },
    {
      "id": "Q31",
      "theme": "06",
      "topic": "English Proficiency",
      "en": "How confident are you communicating in English at work?",
      "zh": "你对在工作中使用英语沟通有多大信心？",
      "follow": [
        {
          "en": "Could you summarize your last project in one minute?",
          "zh": "能否在一分钟内概括最近的项目？"
        },
        {
          "en": "What do you do when you cannot find the right word?",
          "zh": "当你找不到合适的英语词汇时怎么办？"
        }
      ],
      "links": [
        "Q08",
        "Q24",
        "Q16"
      ]
    },
    {
      "id": "Q32",
      "theme": "06",
      "topic": "German Proficiency",
      "en": "Are you learning German, and what language would you use on the job?",
      "zh": "你是否正在学习德语？工作中会使用什么语言？",
      "follow": [
        {
          "en": "Would you accept a position that requires B1 German?",
          "zh": "是否愿意接受要求德语 B1 的岗位？"
        },
        {
          "en": "How would you manage an urgent call in German?",
          "zh": "如果需要紧急使用德语接听电话，你会如何处理？"
        }
      ],
      "links": [
        "Q03",
        "Q11",
        "Q31"
      ]
    },
    {
      "id": "Q33",
      "theme": "06",
      "topic": "Salary, Availability, and Relocation",
      "en": "What are your salary expectations, notice period, and relocation status?",
      "zh": "你的期望薪资、离职通知期以及搬迁安排是什么？",
      "follow": [
        {
          "en": "Do you already hold a German work permit?",
          "zh": "目前是否已经持有德国工作许可？"
        },
        {
          "en": "When could you relocate after receiving an offer?",
          "zh": "收到 Offer 后多久可以搬迁？"
        }
      ],
      "links": [
        "Q03",
        "Q10",
        "Q34"
      ]
    },
    {
      "id": "Q34",
      "theme": "07",
      "topic": "Questions for the Employer",
      "en": "What questions would you like to ask us?",
      "zh": "你有什么问题想问我们？",
      "follow": [
        {
          "en": "Which question matters most to you?",
          "zh": "哪个问题对你来说最重要？"
        },
        {
          "en": "Would you like to know about the next recruitment step?",
          "zh": "你想了解下一阶段的招聘流程吗？"
        }
      ],
      "links": [
        "Q04",
        "Q05",
        "Q33"
      ]
    },
    {
      "id": "Q35",
      "theme": "07",
      "topic": "Closing Statement",
      "en": "Is there anything else you would like us to know before we finish?",
      "zh": "在结束面试之前，还有什么希望我们了解的吗？",
      "follow": [
        {
          "en": "Can you summarize your strongest selling point in one sentence?",
          "zh": "能否用一句话概括你最突出的竞争优势？"
        },
        {
          "en": "Do you have anything to add about your relocation plans?",
          "zh": "关于搬迁安排，还有什么需要补充的吗？"
        }
      ],
      "links": [
        "Q01",
        "Q05",
        "Q23",
        "Q33"
      ]
    },
    {
      "id": "E01",
      "theme": "02",
      "topic": "Job Search While Employed",
      "en": "Why are you looking for a new job so soon after joining TAL?",
      "zh": "为什么刚入职好未来不久就寻找新工作？",
      "links": [
        "Q07",
        "Q10",
        "E10"
      ],
      "follow": []
    },
    {
      "id": "E02",
      "theme": "02",
      "topic": "Study Abroad",
      "en": "Why did you return to China after studying in New Zealand?",
      "zh": "为什么新西兰学习结束后回国？",
      "links": [
        "Q08",
        "Q09"
      ],
      "follow": []
    },
    {
      "id": "E03",
      "theme": "02",
      "topic": "Why Germany",
      "en": "Why Germany rather than New Zealand or another country?",
      "zh": "为什么选择德国而不是其他国家？",
      "links": [
        "Q03",
        "Q11"
      ],
      "follow": []
    },
    {
      "id": "E04",
      "theme": "01",
      "topic": "Role Fit",
      "en": "What are you looking for in your next employer?",
      "zh": "你对下一家雇主有什么期望？",
      "links": [
        "Q04",
        "Q05"
      ],
      "follow": []
    },
    {
      "id": "E05",
      "theme": "06",
      "topic": "Visa Support",
      "en": "Do you require visa or work permit support?",
      "zh": "是否需要工作签证方面的支持？",
      "links": [
        "Q33",
        "Q03"
      ],
      "follow": []
    },
    {
      "id": "E06",
      "theme": "06",
      "topic": "Degree Recognition",
      "en": "Have you had your degree recognized in Germany?",
      "zh": "是否已经完成德国学历认证？",
      "links": [
        "Q33",
        "Q03"
      ],
      "follow": []
    },
    {
      "id": "E07",
      "theme": "01",
      "topic": "Professional Focus",
      "en": "Are you open to a mid-level engineering position?",
      "zh": "是否接受中级工程师岗位？",
      "links": [
        "Q05",
        "Q06"
      ],
      "follow": []
    },
    {
      "id": "E08",
      "theme": "06",
      "topic": "Relocation Plans",
      "en": "Are you flexible about the location of the job?",
      "zh": "是否接受不同工作城市？",
      "links": [
        "Q11",
        "Q33"
      ],
      "follow": []
    },
    {
      "id": "E09",
      "theme": "04",
      "topic": "Team Culture",
      "en": "What is your preferred working environment?",
      "zh": "你喜欢怎样的工作环境？",
      "links": [
        "Q18",
        "Q30"
      ],
      "follow": []
    },
    {
      "id": "E10",
      "theme": "03",
      "topic": "Current Project",
      "en": "Could you briefly describe your current project at TAL?",
      "zh": "简单介绍你目前在好未来负责的项目。",
      "links": [
        "Q06",
        "Q12",
        "Q27"
      ],
      "follow": []
    }
  ],
  "cases": [
    {
      "name": "Content Blocklist",
      "summary": "Sole backend owner for a refactor covering modular design, configuration, and vector search.",
      "ids": [
        "Q12",
        "Q13",
        "Q23",
        "Q26",
        "Q28",
        "Q29"
      ]
    },
    {
      "name": "AI Speaking Practice",
      "summary": "Real-time voice, agent orchestration, Java and Python service integration, and model fallback.",
      "ids": [
        "Q05",
        "Q06",
        "Q12",
        "Q14",
        "Q27",
        "Q28",
        "E10"
      ]
    },
    {
      "name": "Loratar AI Portraits",
      "summary": "Sole backend developer for asynchronous queues, task lifecycle, and retries.",
      "ids": [
        "Q12",
        "Q13",
        "Q23",
        "Q28",
        "Q29"
      ]
    },
    {
      "name": "Ecosystem Gateway",
      "summary": "Large-scale content safety, centralized configuration, cross-team collaboration, and production support.",
      "ids": [
        "Q14",
        "Q16",
        "Q20",
        "Q29"
      ]
    }
  ]
};
