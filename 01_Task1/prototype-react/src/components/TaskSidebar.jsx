import React from 'react'

export default function TaskSidebar({task, onClose, onEdit}){
  if(!task) return null
  return (
    <div className="task-sidebar">
      <div className="sidebar-header">
        <h3>任务详情</h3>
        <button className="btn ghost" onClick={onClose}>关闭</button>
      </div>
      <div className="sidebar-body">
        <div><strong>标题：</strong>{task.title}</div>
        <div><strong>负责人：</strong>{task.assignee||'未指派'}</div>
        <div><strong>进度：</strong>{task.progress||0}%</div>
        <div style={{marginTop:8}}><strong>描述：</strong><div className="task-desc">{task.desc||'—'}</div></div>
      </div>
      <div className="sidebar-footer">
        <button className="btn ghost" onClick={onEdit}>编辑</button>
      </div>
    </div>
  )
}
