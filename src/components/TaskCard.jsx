
import React, { useState } from 'react'
import TaskEmpty from './TaskEmpty'
import { Card } from './ui/card'
import { cn } from '@/lib/utils'
import { Button } from './ui/button'
import { Calendar, CheckCircle2, Circle, SquarePen, Trash2 } from 'lucide-react'
import { Input } from './ui/input'
import { toast } from 'sonner'
import api from '@/lib/axios'




const TaskCard = ({task, index, handleTaskChange}) => {
   const [isEditing, setIsEditing] = useState(false)
   const [updatedTitle, setUpdatedTitle] = useState(task.title || '');
    const deleteTask = async (taskid) => {
        try {
            await api.delete(`/tasks/${taskid}`)
            toast.success('Xóa nhiệm vụ thành công')
            handleTaskChange()
        } catch (error) {
            console.error('Lỗi khi xóa task:', error);
            toast.error('Lỗi khi xóa task');
        }
    }
  const  handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      updateTask();
    }
  };

  const updateTask = async () => {
      try {
        await api.put(`/tasks/${task._id}`, {title: updatedTitle})
        toast.success('Chỉnh sửa nhiệm vụ thành công')
        handleTaskChange()
      } catch (error) {
        console.error('Lỗi khi chỉnh sửa task:', error);
        toast.error('Lỗi khi chỉnh sửa task');
      }
  }

  const toggleComplete = async (taskid) => {
    try {
     if(task.status === "active"){
        await api.put(`/tasks/${taskid}`, {status: "complete", completedAt: new Date().toISOString()})
        toast.success(`${task.title} đã hoàn thành`)
     } else {
         await api.put(`/tasks/${taskid}`, {status: "active", completedAt: null})
         toast.success(`${task.title} đã đổi sang chưa hoàn thành`)
     }
     handleTaskChange()
    } catch (error) {
      console.error('Lỗi khi update nhiệm vụ:', error);
      toast.error('Lỗi khi update nhiệm vụ');
    }
  }

    return (
    <Card className={cn("mt-6 p-6 border-0 bg-gradient-card shadow-custom-md hover:shadow-custom-lg transform-all animate-fade-in group",
        task.status === "complete" && "opacity-50",
    )} style={{animationDelay: `${index * 50}ms`}}>
        <div className='flex items-center gap-4'>
        {/* nut tron */}
        <Button variant='ghost' size='icon'
        className={cn("flex-shrink-0 size-8 rounded-full transition-all duration-200",
            task.status === "complete" ? "text-success hover-text-success/80":
            "text-muted-foreground hover:text-primary",)
        }
        onClick={() => toggleComplete(task._id)}
        >
            {task.status === "complete" ? (
                <CheckCircle2 className='size-5'/>
            ):(
                <Circle className='size-5'/>
            )}

        </Button>
          {/*hien thi hoac chinh sua tieu de*/}
          <div className='flex-1 min-w-0'>
            {isEditing ? (
              <Input placeholder="Cần phải làm gì?" className="flex-1 h-12 text-base border-border/5 focus:border-primary/50 focus:ring-primary/20"
              type="text"
              value={updatedTitle}
              onChange={(e) => setUpdatedTitle(e.target.value)}
              onKeyPress={handleKeyPress}
              onBlur= {() =>{setIsEditing(false);
                 setUpdatedTitle(task.title) || ''}}
              />
            ):(
                <p className={cn("text-base transition-all duration-200", task.status === "complete" ? 
                    "line-through text-muted-foreground  ": "text-foreground")}>{task.title}</p>
            )}

          {/* ngay tao va ngay hoan thanh */}
          <div className='flex items-center gap-2 mt-1'>
           <Calendar className='size-4 text-muted-foreground'/>
           <span>{new Date(task.createdAt).toLocaleString()}</span>
           {task.completedAt && (
               <>
               <span className='text-xs text-muted-foreground'>-</span>
               <Calendar className='size-4 text-muted-foreground'/>
               <span>{new Date(task.completedAt).toLocaleString()}</span>
               </>
           )}
          </div>
          </div>

           {/* nut chinh va xoa */}
           <div className='hidden gap-2 group-hover:inline-flex animate-slide-up'>
            {/* nut edit */}
            <Button variant='ghost' size='icon'
            className='flex-shrink-0 size-8 transition-colors text-muted-foreground hover:text-info'
            onClick={() => {setIsEditing(true); setUpdatedTitle(task.title) || ''}}
            >
                <SquarePen className='size-5'/>
            </Button>

            {/* nut xoa */}
            <Button variant='ghost' size='icon'
            className='flex-shrink-0 size-8 transition-colors text-muted-foreground hover:text-destructive'
            onClick={() => deleteTask(task._id)}
            >
                <Trash2 className='size-5'/>
            </Button>

           </div>


        </div>


    </Card>
  )
}

export default TaskCard