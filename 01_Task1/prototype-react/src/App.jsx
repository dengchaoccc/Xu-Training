import React from 'react'
import Kanban from './components/Kanban'

const sampleProjects = [
  { id: 1, name: '项目 A', department: '研发部', status: '进行中', owner: '张三', progress: 45, start: '2025-10-01', end: '2026-01-31' },
  { id: 2, name: '项目 B', department: '产品部', status: '未开始', owner: '李四', progress: 0, start: '2026-01-10', end: '2026-03-15' },
  { id: 3, name: '项目 C', department: '运维部', status: '阻塞', owner: '王五', progress: 70, start: '2025-09-01', end: '2025-12-30' }
]

function Header(){
  return (
    <header className="header">
      <div className="brand">项目任务管理平台 · 原型</div>
      <div className="header-actions">
        <input className="search" placeholder="搜索项目、负责人、部门..." />
        <button className="btn">+ 新建项目</button>
      </div>
    </header>
  )
}

function Sidebar(){
  return (
    <aside className="sidebar">
      <nav>
        <ul>
          <li className="active">仪表盘</li>
          <li>看板</li>
          <li>甘特</li>
          <li>报表</li>
          <li>设置</li>
        </ul>
      </nav>
    </aside>
  )
}

function ProjectCard({p}){
  return (
    <div className="project-card">
      <div className="project-header">
        <div className="project-name">{p.name}</div>
        <div className="project-status">{p.status}</div>
      </div>
      <div className="project-body">
        <div>负责人: {p.owner}</div>
        <div>部门: {p.department}</div>
        <div>进度: <strong>{p.progress}%</strong></div>
        <div>计划: {p.start} → {p.end}</div>
      </div>
    </div>
  )
}

function AiPanel(){
  return (
    <section className="card ai-panel">
      <h3>AI 风险洞察</h3>
      <div className="insight">项目 A 预计延迟概率：<span className="risk high">72%</span></div>
      <div className="insight">触发因子：任务依赖冲突、关键成员工时不足</div>
      <button className="btn ghost">查看详情</button>
    </section>
  )
}

function GanttPlaceholder(){
  return (
    <section className="card gantt">
      <h3>甘特图（占位）</h3>
      <div className="gantt-box">甘特图组件占位，供集成第三方组件或自研</div>
    </section>
  )
}

export default function App(){
  return (
    <div className="app">
      <Header />
      <div className="layout">
        <Sidebar />
        <main className="main">
          <section className="cards">
            <div className="stat card">
              <div className="stat-title">活跃项目</div>
              <div className="stat-value">3</div>
            </div>
            <div className="stat card">
              <div className="stat-title">延迟预警</div>
              <div className="stat-value">1</div>
            </div>
            <div className="stat card">
              <div className="stat-title">成员负荷</div>
              <div className="stat-value">中等</div>
            </div>
          </section>

          <section className="main-grid">
            <div className="projects">
              <h2>项目列表</h2>
              <div className="project-list">
                {sampleProjects.map(p => <ProjectCard key={p.id} p={p} />)}
              </div>
            </div>

            <aside className="right-col">
              <AiPanel />
              <GanttPlaceholder />
            </aside>
          </section>

          <section className="bottom-cards">
            <div className="card kanban">
              <h3>看板</h3>
              <div className="kanban-box"><Kanban /></div>
            </div>
            <div className="card reports">
              <h3>报表（占位）</h3>
              <div className="reports-box">成员绩效 / 里程碑达成率</div>
            </div>
          </section>
        </main>
      </div>
    </div>
  )
}
