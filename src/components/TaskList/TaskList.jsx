import React from 'react'
import NewTask from './NewTask'
import CompleteTask from './CompleteTask'
import AcceptTask from './AcceptTask'
import FailedTask from './FailedTask'

const TaskList = ({data}) => {
  console.log(data);
  
  return (
    <div id='tasklist' className='h-[55%] overflow-x-auto w-full py-5  mt-10 flex items-center justify-start gap-5 flex-nowrap'>
       {
        data.tasks.map((e)=>{
          if(e.active){
            return <AcceptTask data={e}/>
          }
          if(e.newTask){
            return <NewTask data={e}/>
          }
          if(e.completed){
            return <CompleteTask data={e}/>
          }
          if(e.failed){
            return <FailedTask data={e}/>
          }
        })
       }
       
        
    </div>
  )
}

export default TaskList