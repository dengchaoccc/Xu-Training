import React, { useState, useEffect } from 'react'

export default function TaskModal({task, onClose, onSave}){
  const [form, setForm] = useState({ title:'', assignee:'', progress:0, desc:'' })

  useEffect(()=>{
    if(task) setForm({ title: task.title||'', assignee: task.assignee||'', progress: task.progress||0, desc: task.desc||'' })
  },[task])

  function handleSave(){
    const updated = { ...task, ...form }
    onSave && onSave(updated)
  }

  if(!task) return null

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e=>e.stopPropagation()}>
        <div className="modal-header">
          <h3>编辑任务</h3>
          <button className="btn ghost" onClick={onClose}>关闭</button>
        </div>
        <div className="modal-body">
          <label>标题</label>
          <input value={form.title} onChange={e=>setForm(f=>({...f,title:e.target.value}))} />
          <label>负责人</label>
          <input value={form.assignee} onChange={e=>setForm(f=>({...f,assignee:e.target.value}))} />
          <label>进度 (%)</label>
          <input type="number" value={form.progress} onChange={e=>setForm(f=>({...f,progress:Number(e.target.value)||0}))} />
          <label>描述</label>
          <textarea value={form.desc} onChange={e=>setForm(f=>({...f,desc:e.target.value}))} />
        </div>
        <div className="modal-footer">
          <button className="btn ghost" onClick={onClose}>取消</button>
          <button className="btn" onClick={handleSave}>保存</button>
        </div>
      </div>
    </div>
  )
}
