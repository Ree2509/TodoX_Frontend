import AddTask from '@/components/AddTask';
import DateTimeFilter from '@/components/DateTimeFilter';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import StatsAndFilter from '@/components/StatsAndFilter';
import TaskList from '@/components/TaskList';
import TaskListPagination from '@/components/TaskListPagination';
import React, { useEffect, useState } from 'react';
import { toast } from 'sonner';
import axios from 'axios';
import api from '@/lib/axios';
import { visibleTaskLimit } from '@/lib/data';


const  Home = () => {
    const [taskBuffer, setTaskBuffer] = useState([]);
    const [activeCount, setActiveCount] = useState(0);
    const [completeCount, setCompleteCount] = useState(0);
    const [filterType, setFilterType] = useState('all');
    const [dateQuery, setDateQuery] = useState('today');
    const [page, setPage] = useState(1);
    const fetchTasks = async () => {
      try {
        const res = await api.get(`/tasks?filter=${dateQuery}`);
        setTaskBuffer(res.data.tasks);
        setActiveCount(res.data.activeCount)
        setCompleteCount(res.data.completeCount)
      
      } catch (error) {
        console.error('Loi khi truy xuat task:', error);
        toast.error('Loi khi truy xuat task');
      }
    }
  useEffect(() => {

    fetchTasks();
  },[dateQuery])


  useEffect(() => {
    setPage(1);
  }, [filterType, dateQuery]);

  const handleTaskChanged = () => {
   fetchTasks();
  };

  const filteredTask = taskBuffer.filter((task) => {
   switch (filterType) {
     case 'all':
       return true;
     case 'active':
       return task.status === 'active';
     case 'complete':
       return task.status === 'complete';
     default:
       return true;
   }
  });

  const visibleTasks = filteredTask.slice((page - 1) * visibleTaskLimit, page * visibleTaskLimit);
  if(visibleTasks.length === 0 && page > 1) setPage(page - 1);
  const totalPage = Math.ceil(filteredTask.length / visibleTaskLimit);
  const handleNextPage = () => {
    if (page < totalPage) {
      setPage((prev) => prev + 1);
    }
  };
  

  const handlePrevPage = () => {
    if (page > 1) {
      setPage((prev) => prev - 1);
    }
  };

  const handlePageChange = (page) => {
    setPage(page);
  };




    return ( 
        <div className="min-h-screen w-full bg-[#f8fafc] relative">
  {/* Soft Morning Mist Background */}
  <div
    className="absolute inset-0 z-0"
    style={{
      backgroundImage: `
        linear-gradient(135deg, 
          rgba(248,250,252,1) 0%, 
          rgba(219,234,254,0.7) 30%, 
          rgba(165,180,252,0.5) 60%, 
          rgba(129,140,248,0.6) 100%
        ),
        radial-gradient(circle at 20% 30%, rgba(255,255,255,0.6) 0%, transparent 40%),
        radial-gradient(circle at 80% 70%, rgba(199,210,254,0.4) 0%, transparent 50%),
        radial-gradient(circle at 40% 80%, rgba(224,231,255,0.3) 0%, transparent 60%)
      `,
    }}
  />
  {/* Your Content/Components */}
        <div className='container pt-8 mx-auto relative z-10'>
           <div className='w-full max-w-2xl p-6 mx-auto space-y-6'></div>

            {/*Dau trang*/}
            <Header/>
            {/* Tao nhiem vu */}
            <AddTask  handleNewTask={handleTaskChanged}/>
            {/* Thong ke va bo loc */}
            <StatsAndFilter
              filter={filterType}
              setFilter={setFilterType}
              
              activeTaskCount={activeCount}
              completedTaskCount={completeCount} />
            {/* Danh sach nhim vu */}
            <TaskList filterTasks={visibleTasks} filter={filterType} handleTaskChange={handleTaskChanged}/>
            {/* Phan trang va loc theo date */}
            <div className='flex flex-col items-center justify-between gap-6 sm:flex-row'>
                <TaskListPagination
                handleNextPage={handleNextPage}
                handlePrevPage={handlePrevPage}
                handlePageChange={handlePageChange}
                page={page}
                totalPage={totalPage}
                />
                <DateTimeFilter dateQuery={dateQuery} setDateQuery={setDateQuery}/>
            </div>

            <Footer
            activeTasksCount={activeCount}
            completedTasksCount={completeCount}
            />


        </div>
</div>

     );
  }
export default Home;