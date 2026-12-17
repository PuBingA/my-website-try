export type ProjectHighlight = {
  metric: string;
  label: string;
  detail: string;
};

export type MasterProject = {
  id: string;
  no: string;
  icon: string;
  title: string;
  subtitle: string;
  period: string;
  role: string;
  summary: string;
  highlights: ProjectHighlight[];
  tags: string[];
  /** 可选：GitHub / 在线体验 / 技术文档链接（留空则自动隐藏按钮） */
  githubUrl?: string;
  demoUrl?: string;
  docUrl?: string;
  /** 可选：本地视频 (/demos/xxx.mp4)、腾讯云 COS/阿里云 OSS 直链，或 B 站 BV 号。留空则自动隐藏视频区 */
  videoUrl?: string;
  videoCaption?: string;
  /** 支持标准 Markdown，在任意章节内直接写 ![图注](/projects/xxx.png) 即可穿插带点击放大灯箱的高清截图 */
  docMarkdown: string;
};

export type UndergradProject = {
  no: string;
  year: string;
  role: string;
  title: string;
  text: string;
  tags: string[];
  url: string;
  icon: string;
};

/**
 * ============================================================================
 * 硕士项目维护区（以后新增或更新项目，只需要修改这个数组并 git push 即可）
 * 1. 把真实截图放进 public/projects/ 文件夹
 * 2. 在 docMarkdown 对应章节中写 ![图注说明](/projects/你的图片.png)
 * 3. 如需放视频，把压缩后的 MP4 放进 public/demos/ 或填 B 站 / COS 链接到 videoUrl
 * ============================================================================
 */
export const masterProjects: MasterProject[] = [
  {
    id: "conversational-ai-agent",
    no: "01",
    icon: "◈",
    title: "通用对话式智能体系统（类 GPT 聊天 Agent）",
    subtitle: "支持多轮流式对话、工具调用（Function Calling）与上下文记忆管理的全栈 AI Agent 应用",
    period: "2026.09 — 至今",
    role: "独立设计 · 全栈与 Agent 架构",
    summary:
      "面向复杂问答与任务执行场景构建的对话式智能体系统，解决普通大模型接口缺乏工具扩展、长对话上下文遗忘与响应交互割裂的问题，提供接近生产级聊天助手的端到端体验。",
    highlights: [
      { metric: "SSE 流式", label: "低延迟对话与思考链可视化", detail: "支持逐字流式输出、随时中断与思考过程折叠回显" },
      { metric: "Tool Use", label: "可扩展工具编排与检索", detail: "统一 Tool Schema 注册，支持多步推理与外部能力调用" },
      { metric: "多模型适配", label: "统一 LLM 抽象接入层", detail: "无缝切换 GPT / Gemini / DeepSeek 等主流模型接口" },
    ],
    tags: ["AI Agent", "LLM", "Function Calling", "SSE Streaming", "Full-Stack"],
    githubUrl: "",
    demoUrl: "",
    videoUrl: "",
    docMarkdown: `## 1. 业务背景与产品定位

普通的单轮模型问答很难直接胜任多步骤任务。本项目从真实交互体验出发，将**流式对话前端、上下文记忆压缩、外部工具调用与多模型路由**整合为一套清晰可扩展的 Agent 应用。

> 核心设计目标：让模型不止停留在“文本补全”，而是具备可观测的思考过程、可靠的工具调用闭环与稳定的长对话体验。

![Fig. 01 · 多轮流式对话与上下文管理主界面](/projects/agent-chat.svg)

## 2. 核心业务与交互设计

- **流式响应与状态机解耦**：采用 SSE（Server-Sent Events）实现低首字延迟流式输出，并将普通文本流、工具调用状态、错误降级分别建模，支持随时中断与重新生成。
- **上下文窗口治理**：结合滑动窗口与历史摘要压缩策略，在保持多轮对话连贯性的同时避免 Token 成本失控。
- **富文本原生渲染**：对话区原生支持 Markdown 排版、代码块高亮、结构化表格以及多会话历史持久化切换。

## 3. 工具编排与模型适配架构

![Fig. 02 · Function Calling 工具编排与多模型统一接入链路](/projects/agent-tools.svg)

- **统一工具注册机制**：通过标准化 Schema 描述外部工具的入参、校验规则与超时策略，模型触发调用后自动在界面以折叠卡片回显执行状态与返回结果。
- **多模型统一抽象层**：封装一致的请求与流式解析协议，支持按任务复杂度灵活切换 GPT、Gemini、DeepSeek 等模型，降低单一供应商耦合。
- **工程权衡（Trade-offs）**：优先采用轻量化状态机编排而非重型黑盒框架，确保每一步 Prompt、工具入参与异常日志完全可控、便于调试与二次扩展。`,
  },
  {
    id: "bank-risk-investigation-agent",
    no: "02",
    icon: "✦",
    title: "银行风控管理平台 · 内嵌风险交易调查 Agent",
    subtitle: "面向金融风控专员的异常交易告警工作台与可解释、人机协同的自动化调查智能体",
    period: "2026.10 — 至今",
    role: "核心研发 · 风控工作流与 Agent 设计",
    summary:
      "针对传统银行反欺诈人工核查耗时、跨表取证繁琐的痛点，在风控管理后台内嵌专用调查 Agent，自动拉取关联流水与风险特征并输出可审计的调查报告，与客户网银系统形成端到端风控闭环。",
    highlights: [
      { metric: "4 步闭环", label: "告警 → 取证 → 推理 → 复核", detail: "将原本跨多个后台页面的调查流程收敛为单工作台闭环" },
      { metric: "Explainable", label: "可追溯推理链与结构化报告", detail: "每条风险结论均附带原始交易与规则依据，满足合规审计" },
      { metric: "HITL 安全", label: "权限隔离与人工最终审批", detail: "Agent 仅拥有只读取证权限，冻结/放行强制风控专员确认" },
    ],
    tags: ["FinTech", "Risk Control", "AI Agent", "Human-in-the-Loop", "Auditability"],
    githubUrl: "",
    demoUrl: "",
    videoUrl: "",
    docMarkdown: `## 1. 业务痛点与系统联动

银行风控专员在处理高风险交易告警时，往往需要在账户资料、近 30 天交易流水、设备指纹、收款人黑名单等多个页面间反复切换拼凑证据。本项目与**「03 客户网银软件系统」**实时联动：当网银端触发高风险转账规则时，异常事件自动进入本平台待查队列。

> 金融场景第一原则：**可解释性（Explainability）与安全边界优先于全自动执行**。Agent 负责高效取证与综合研判，最终处置权严格保留给人工风控专员。

![Fig. 01 · 银行风控管理平台高风险交易预警列表与详情工作台](/projects/bank-alert.svg)

## 2. 端到端业务流程设计

- **01 风险告警分层排队**：按风险评分（高 / 中 / 低）与触发规则标签（异地大额、高频拆分、新设备首笔等）聚合异常交易，支持快速筛选与定位。
- **02 一键唤起内嵌调查 Agent**：风控专员选中可疑交易后，Agent 自动调用只读业务工具，并行拉取客户历史行为基线、对手方画像与关联交易记录。
- **03 推理链与结构化调查报告**：Agent 将分散数据交叉核验，输出包含**风险要点摘要、证据时间线、置信度依据与建议处置动作**的结构化报告。

![Fig. 02 · 内嵌风控调查 Agent 自动取证、推理链与人机协同审批闭环](/projects/bank-agent-report.svg)

## 3. 安全边界与关键工程权衡

| 设计维度 | 方案选择 | 核心考量 |
| --- | --- | --- |
| 工具权限模型 | Agent 仅授予只读查询权限 | 杜绝模型幻觉或 Prompt 注入导致误冻结客户账户 |
| 决策与处置 | Human-in-the-Loop 人工复核确认 | 满足金融行业合规审计与责任可追溯要求 |
| 数据安全 | 敏感字段脱敏 + 完整调用链留痕 | 防止隐私泄露，支持事后复盘与策略迭代 |`,
  },
  {
    id: "online-banking-platform",
    no: "03",
    icon: "❖",
    title: "客户网银软件系统",
    subtitle: "覆盖账户总览、安全转账、交易明细与实时风控联动的现代化 C 端网上银行应用",
    period: "2026.10 — 至今",
    role: "核心研发 · 业务建模与前后端实现",
    summary:
      "面向个人客户设计的网上银行客户端系统，完整覆盖账户资产查询、转账汇款、交易账单检索与安全校验流程，并与银行风控管理平台实时打通，验证从 C 端发起交易到 B 端智能风控拦截的完整金融链路。",
    highlights: [
      { metric: "ACID 事务", label: "资金扣减与幂等防重设计", detail: "保障并发转账下的账务强一致性，杜绝重复扣款" },
      { metric: "风控联动", label: "直连 B 端风险监测引擎", detail: "高风险转账实时挂起/拦截并推送至风控调查 Agent" },
      { metric: "安全交互", label: "金融级 C 端体验与隐私保护", detail: "敏感信息掩码、二次确认校验与清晰状态反馈" },
    ],
    tags: ["Online Banking", "FinTech", "Transaction Safety", "Full-Stack", "Security"],
    githubUrl: "",
    demoUrl: "",
    videoUrl: "",
    docMarkdown: `## 1. 业务定位与核心用户旅程

个人网银是最贴近真实用户的金融入口，界面必须兼顾**信息清晰度、操作确定性与资金安全感**。本系统围绕客户最高频的三类动作展开设计：资产总览、转账汇款与账单追溯。

![Fig. 01 · 客户网银端账户总览、资产分布与交易明细界面](/projects/ebank-dashboard.svg)

## 2. 核心业务设计重点

- **低认知负担的资产视图**：首页直观呈现可用余额、近期收支变化与快捷操作入口，避免冗余信息干扰；交易明细支持按时间范围、金额区间与收支状态精准筛选。
- **转账全链路一致性**：转账提交前执行收款人合法性、单笔/日累计限额与余额校验；后端通过数据库事务与**幂等令牌（Idempotency Key）**确保网络抖动或重复点击不会引发重复扣款。
- **清晰的状态回执机制**：每笔交易明确区分「处理中 / 已完成 / 触发风控审核中 / 已拦截」四种状态，让客户随时掌握资金去向。

## 3. 与银行风控管理平台的实时联动

![Fig. 02 · 转账安全校验与银行风控平台实时拦截联动流程](/projects/ebank-transfer.svg)

- **实时风控前置校验**：当客户发起异常大额、陌生账户或非常用环境转账时，系统实时触发风控规则挂起交易并给出友好提示。
- **跨端业务闭环**：被挂起的异常交易会同步写入**「02 银行风控管理平台」**，由内嵌调查 Agent 自动完成多维度证据核查并交由风控专员最终放行或拦截，完整打通 C 端业务与 B 端智能风控。`,
  },
];

export const undergradProjects: UndergradProject[] = [
  {
    no: "01",
    year: "2025.11 — 2026.06",
    role: "核心研发",
    title: "实时协同编程共享终端的细粒度动态权限控制",
    text: "基于开源远程协同工具，设计并实现终端级细粒度权限模型与用户交互界面，结合 AI 实现上下文感知的动态权限调节。",
    tags: ["JavaScript", "WebSocket", "权限控制", "AI"],
    url: "https://github.com/cscw-and-se/collaboration-tools/tree/test-authority-management",
    icon: "⌘",
  },
  {
    no: "02",
    year: "2025.04 — 2025.06",
    role: "核心研发",
    title: "基于 ROS 的多车协同建图系统",
    text: "搭建多小车协同建图环境，完成多传感器同步标定、分布式特征提取与前端匹配，以及多机器人地图拼接与后端优化。",
    tags: ["C++", "ROS", "Linux", "SLAM"],
    url: "https://github.com/Eurekahah/mr_slam_eureka",
    icon: "◇",
  },
  {
    no: "03",
    year: "2025.02 — 2025.04",
    role: "前端研发",
    title: "MaintainMind 飞机发动机智能运维平台",
    text: "独立负责 Web 前端开发，结合深度学习模型与大语言模型实现发动机健康状态展示与维护建议交互。",
    tags: ["Vue", "Web", "AI 辅助运维"],
    url: "https://github.com/Augensternst/TJ-Software-management",
    icon: "✦",
  },
  {
    no: "04",
    year: "2024.09 — 2024.12",
    role: "建模与交互",
    title: "3D Gaussian Splatting 建模 Web 应用",
    text: "结合 3DGS 算法与 Web 交互界面，面向普通用户实现照片或视频到三维场景建模与在线浏览。",
    tags: ["3DGS", "Python", "Web"],
    url: "https://github.com/graphdeco-inria/gaussian-splatting",
    icon: "◈",
  },
  {
    no: "05",
    year: "2024.09 — 2024.12",
    role: "核心研发",
    title: "儿童 AI 语言学习助手",
    text: "应用自然语言处理与语音识别技术，面向儿童设计友好交互与智能学习反馈流程。",
    tags: ["AI", "NLP", "语音识别"],
    url: "https://github.com/Augensternst/TJ-Software-Engineering",
    icon: "✿",
  },
  {
    no: "06",
    year: "2024.09 — 2024.11",
    role: "前端研发",
    title: "乐器交易电商平台",
    text: "基于 Vue 实现核心电商前端，提供乐器浏览、筛选、购物车与订单管理等完整交易流程。",
    tags: ["Vue", "JavaScript", "电商"],
    url: "https://github.com/w1ntercube/TJ-SE-Design",
    icon: "♫",
  },
  {
    no: "07",
    year: "2024.06 — 2024.08",
    role: "全栈开发",
    title: "植物养护论坛与百科",
    text: "负责登录鉴权、社区评论、资料检索与百科内容管理，打通前后端业务接口。",
    tags: ["Spring Boot", "MySQL", "Vue"],
    url: "https://github.com/eth1ear/FlowersWhispering",
    icon: "❀",
  },
  {
    no: "08",
    year: "2023.11 — 2024.01",
    role: "核心开发",
    title: "Cocos2d-x 塔防游戏",
    text: "使用 C++ 与 Cocos2d-x 实现地图波次、防御塔升级、战斗逻辑与 UI 动效。",
    tags: ["C++", "Cocos2d-x", "游戏开发"],
    url: "https://github.com/PuBingA/WuHuAirline",
    icon: "⚔",
  },
];
