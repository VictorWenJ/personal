// 依据 docs/ 中的中英文详细个人经历。人数、职责及指标均保留其原有口径。
const personalCases = [
  ['AI Speaking Practice', 'TAL Education Group · Since July 2026. Pilot stage. I primarily develop WebFlux real-time voice and agent services and FastAPI practice data and assessment services. Colleagues own the frontend and content management. Follow-ups include session registration, translation fallback, sentence scoring, and feedback reports.'],
  ['Content Blocklist', 'Momo · Sole backend engineer. I separated the asset library, vector search registration, and service configuration, and owned the work from design through launch. Observed request traffic rose from about 50 to 300 QPS as additional business lines joined.'],
  ['Loratar AI Portraits', 'Momo · Sole backend engineer. I built Redis queues, consumer rate controls, task state tracking, and retries. Model engineers supplied the image model.'],
  ['Ecosystem Gateway', 'Momo · I primarily owned ciasp data and configuration management and helped with rollout and production support. The platform averaged about 7,000 QPS. Colleagues owned dispatcher, dmc, and the annotation platform.'],
  ['Multi-Business Customer Service', 'Momo · I owned the backend for customer service data and workflow configuration and contributed to configuration versioning and approval. A colleague built the execution engine.', ['Q12','Q14','Q16','Q26','Q30']],
  ['Air–Rail Connections', 'Qunar · I contributed to API and business workflow updates, investigated data anomalies, and helped integrate systems.', ['Q02','Q12','Q14','Q20']],
  ['Enterprise HR Management System', 'Oriental JinXin · I contributed to backend implementation and testing for attendance, expense reimbursement, and project approvals.', ['Q02','Q12','Q13']],
  ['Damai TV Box Admin Console', 'Jiashitianxia · As a full-stack intern, I helped build admin pages and business APIs and contributed to testing and maintenance.', ['Q02','Q10','Q25']],
  ['Personal Java Agent Runtime', 'A personal project during my career transition exploring Provider, Prompt, Context, Memory, and Tool modules and tool calling.', ['Q06','Q09','Q24','Q27']]
];
const personalRoutes = {
  "Q02": [
    [
      "Mentioning your move from early systems delivery to backend product development",
      "Q12",
      "Q23"
    ]
  ],
  "Q04": [
    [
      "Mentioning technical responsibilities and growth opportunities",
      "Q05",
      "Q10"
    ]
  ],
  "Q05": [
    [
      "Mentioning real-time voice and model fallback",
      "E10",
      "Q27"
    ]
  ],
  "Q06": [
    [
      "Mentioning your own Agent Runtime",
      "Q09",
      "Q27"
    ]
  ],
  "Q10": [
    [
      "Mentioning a desire for broader delivery ownership",
      "Q13",
      "Q26"
    ]
  ],
  "Q11": [
    [
      "Mentioning the working language or relocation",
      "Q32",
      "Q33"
    ]
  ],
  "Q15": [
    [
      "Mentioning a disagreement over delivery priorities",
      "Q17",
      "Q19"
    ]
  ],
  "Q16": [
    [
      "Mentioning how you explained risks or incidents to product stakeholders",
      "Q14",
      "Q20"
    ]
  ],
  "Q17": [
    [
      "Mentioning a colleague missing a deadline",
      "Q14",
      "Q19"
    ]
  ],
  "Q18": [
    [
      "Mentioning how reviews and mentoring helped build trust",
      "Q22",
      "Q25"
    ]
  ],
  "Q19": [
    [
      "Mentioning reduced scope or postponed features",
      "Q13",
      "Q28"
    ]
  ],
  "Q21": [
    [
      "Mentioning a process change after a retrospective",
      "Q22",
      "Q26"
    ]
  ],
  "Q22": [
    [
      "Mentioning how feedback changed your approach",
      "Q21",
      "Q24"
    ]
  ],
  "Q23": [
    [
      "Mentioning independent ownership of a project through launch",
      "Q12",
      "Q13"
    ]
  ],
  "Q24": [
    [
      "Mentioning English as a constraint in technical communication",
      "Q31",
      "Q32"
    ]
  ],
  "Q25": [
    [
      "Mentioning how reviews or integration testing helped a new colleague",
      "Q14",
      "Q18"
    ]
  ],
  "Q26": [
    [
      "Mentioning initiating the Content Blocklist refactor",
      "Q12",
      "Q28",
      "Q29"
    ]
  ],
  "Q27": [
    [
      "Mentioning how you handled a model-service failure",
      "E10",
      "Q20",
      "Q28"
    ]
  ],
  "Q28": [
    [
      "Mentioning queues and retries to protect downstream services",
      "Q12",
      "Q29"
    ]
  ],
  "Q29": [
    [
      "Mentioning metrics, monitoring, and team contributions",
      "Q12",
      "Q23"
    ]
  ],
  "Q30": [
    [
      "Mentioning cross-cultural communication and clarifying expectations",
      "Q16",
      "Q31"
    ]
  ],
  "Q31": [
    [
      "Summarizing a recent project in English",
      "E10",
      "Q32"
    ]
  ],
  "Q32": [
    [
      "Mentioning the role's working language and German for daily life",
      "Q11",
      "Q31"
    ]
  ],
  "Q34": [
    [
      "Mentioning an interest in the team and delivery process",
      "Q04",
      "Q18"
    ]
  ],
  "Q35": [
    [
      "Mentioning your current role and next career step",
      "E10",
      "Q10"
    ]
  ],
  "E01": [
    [
      "Mentioning your current work and reasons for changing roles",
      "E10",
      "E04"
    ]
  ],
  "E02": [
    [
      "Mentioning the career transition after finishing your course",
      "Q08",
      "Q09"
    ]
  ],
  "E03": [
    [
      "Mentioning long-term career goals",
      "Q03",
      "Q10"
    ]
  ],
  "E04": [
    [
      "Mentioning the backend responsibilities you want to own",
      "Q05",
      "Q06"
    ]
  ],
  "E05": [
    [
      "Mentioning work permit steps and your availability",
      "Q33",
      "E06"
    ]
  ],
  "E06": [
    [
      "Mentioning degree documents you can provide",
      "E05",
      "Q33"
    ]
  ],
  "E07": [
    [
      "Mentioning how seniority depends on the scope of responsibility",
      "Q05",
      "Q06"
    ]
  ],
  "E08": [
    [
      "Mentioning office location or start-date requirements",
      "Q11",
      "Q33"
    ]
  ],
  "E09": [
    [
      "Mentioning how you prefer teams to communicate",
      "Q18",
      "Q30"
    ]
  ]
};
