import React, { useState } from 'react'
import { Card } from './ui/card'
import { Input } from './ui/input'
import { Plus } from 'lucide-react'
import { Button } from './ui/button'
import axios from 'axios'
import { toast } from 'sonner'
import api from '@/lib/axios'

const AddTask = ({handleNewTask}) => {
  const [newTask, setNewTask] = useState('')
  const addTask = async () => {
    if(newTask.trim()){
      try {
        await api.post('/tasks', {title: newTask})
        toast.success('Thêm nhiệm vụ thành công')
         if (handleNewTask && typeof handleNewTask === 'function') {
          handleNewTask()
        }
      } catch (error) {
        console.error('Lỗi khi thêm task:', error);
        toast.error('Lỗi khi thêm task');
      }
      setNewTask('')
    } else{
      toast.error('Vui lòng nhập nhiệm vụ')
    }
  }

  const  handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      addTask();
    }
  };

  return (
    <Card className="p-6 border-0 bg-gradient-card shadow-custom-lg">
      <div className='flex flex-col gap-3 sm:flex-row'>
        <Input type="text" placeholder="Cần phải làm gì?" className="h-12 text-base bg-slate-50 sm:flex-1 border-border/5 focus:border-primary/50
        forcus:ring-primary/20" 
        value={newTask}
        onChange={(e) => setNewTask(e.target.value)}
        onKeyPress={handleKeyPress}
        />
        
      <Button variant="gradient" size="xl" className="px-6"  onClick={addTask} disabled={!newTask.trim()}>
        <Plus className='size-5'/>
        Thêm 
        
        </Button>

      </div>
    </Card>
  )
}

export default AddTask