import React, { useState, useEffect } from 'react'
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd'
import TaskModal from './TaskModal'
import TaskSidebar from './TaskSidebar'

const STORAGE_KEY = 'kanban-data-v1'

const initial = {
  columns: {
    todo: { id: 'todo', title: '待办', tasks: [ {id:'t1', title:'需求评审'}, {id:'t2', title:'设计原型'} ] },
    inprogress: { id: 'inprogress', title: '进行中', tasks: [ {id:'t3', title:'开发首页'} ] },
    done: { id: 'done', title: '已完成', tasks: [ {id:'t4', title:'环境搭建'} ] }
  },
  order: ['todo','inprogress','done']
}

function KanbanColumn({column, index}){
  return (
    <div className="column">
      <div className="column-title">{column.title}</div>
      <Droppable droppableId={column.id}>
        {(provided)=> (
          <div className="task-list" ref={provided.innerRef} {...provided.droppableProps}>
                    {column.tasks.map((task, idx)=> (
                      <Draggable key={task.id} draggableId={task.id} index={idx}>
                        {(p)=> (
                          <div className="task" ref={p.innerRef} {...p.draggableProps} {...p.dragHandleProps}
                            onClick={(e)=>{ e.stopPropagation(); setSelectedTask(task) }}
                            onDoubleClick={(e)=>{ e.stopPropagation(); setSelectedTask(task); setShowModal(true) }}
                          >
                            {task.title}
                          </div>
                        )}
                      </Draggable>
                    ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </div>
  )
}

export default function Kanban(){
  const [data, setData] = useState(initial)
  const [selectedTask, setSelectedTask] = useState(null)
  const [showModal, setShowModal] = useState(false)

  // load from localStorage on mount
  useEffect(()=>{
    try{
      const raw = localStorage.getItem(STORAGE_KEY)
      if(raw){
        const parsed = JSON.parse(raw)
        // basic validation
        if(parsed && parsed.columns) setData(parsed)
      }
    }catch(e){
      // ignore
    }
  },[])

  // persist to localStorage on change
  useEffect(()=>{
    try{ localStorage.setItem(STORAGE_KEY, JSON.stringify(data)) }catch(e){}
  },[data])

  function onDragEnd(result){
    const {destination, source, draggableId} = result
    if(!destination) return
    if(destination.droppableId === source.droppableId && destination.index === source.index) return

    const sourceCol = data.columns[source.droppableId]
    const destCol = data.columns[destination.droppableId]

    // moving within same column
    if(sourceCol === destCol){
      const newTasks = Array.from(sourceCol.tasks)
      const [moved] = newTasks.splice(source.index,1)
      newTasks.splice(destination.index,0,moved)
      const newCol = { ...sourceCol, tasks: newTasks }
      setData(prev => ({ ...prev, columns: { ...prev.columns, [newCol.id]: newCol } }))
      return
    }

    // moving across columns
    const sourceTasks = Array.from(sourceCol.tasks)
    const [moved] = sourceTasks.splice(source.index,1)
    const destTasks = Array.from(destCol.tasks)
    destTasks.splice(destination.index,0,moved)

    const newSource = { ...sourceCol, tasks: sourceTasks }
    const newDest = { ...destCol, tasks: destTasks }

    setData(prev => ({ ...prev, columns: { ...prev.columns, [newSource.id]: newSource, [newDest.id]: newDest } }))
  }

  return (
    <div className="kanban-root">
      <DragDropContext onDragEnd={onDragEnd}>
        <div className="kanban-board">
          {data.order.map(colId => (
            <div key={colId}>
              <KanbanColumn column={data.columns[colId]} />
            </div>
          ))}
        </div>
      </DragDropContext>
      {selectedTask && (
        <TaskSidebar task={selectedTask} onClose={() => setSelectedTask(null)} onEdit={() => setShowModal(true)} />
      )}
      {showModal && (
        <TaskModal task={selectedTask} onClose={() => setShowModal(false)} onSave={(updated)=>{
          // find and update task in data
          const newCols = { ...data.columns }
          for(const cid of Object.keys(newCols)){
            newCols[cid] = { ...newCols[cid], tasks: newCols[cid].tasks.map(t => t.id === updated.id ? updated : t) }
          }
          setData(prev => ({ ...prev, columns: newCols }))
          setSelectedTask(updated)
          setShowModal(false)
        }} />
      )}
    </div>
  )
}
