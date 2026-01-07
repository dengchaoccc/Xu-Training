# 交互流（Mermaid）

![Interaction Flow](./interaction-flow.svg)

```mermaid
flowchart TD
  A[仪表盘] --> B[项目列表]
  B --> C[项目详情]
  C --> D[任务详情]
  C --> E[看板视图]
  C --> F[甘特视图]
  A --> G[报表]
  A --> H[设置]

  subgraph Actions
    I[新建项目]
    J[分配任务]
    K[更新进度]
    L[触发 AI 预警]
    M[发送通知]
  end

  B --> I
  C --> J
  D --> K
  K --> L
  L --> M
  M --> C

  style A fill:#081226,stroke:#00e6ff,color:#cfefff
  style B fill:#081226,stroke:#7c4dff
  style C fill:#081226,stroke:#00e6ff
```

说明：
- 流程覆盖从仪表盘到项目与任务的主要跳转。  
- 交互点包括新建/分配/更新；AI 评估在进度更新后触发并发送通知给负责人/成员。