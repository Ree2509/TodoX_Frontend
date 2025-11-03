import { FilterType } from '@/lib/data'
import { Filter } from 'lucide-react'
import React from 'react'
import { Button } from './ui/button'

const StatsAndFilter = ({ completedTaskCount = 0, activeTaskCount = 0, filter = "all", setFilter}) => {
  return (
    <div className='flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center mt-6'>

      {/* phan thong ke - sử dụng div thay vì Badge */}
      <div className='flex gap-3'>
        <div className='bg-blue-50 text-blue-700 border border-blue-200 px-3 py-1 text-sm font-medium rounded-md dark:bg-blue-900/20 dark:text-blue-300 dark:border-blue-800'>
          {activeTaskCount} {FilterType.active}
        </div>
        <div className='bg-green-50 text-green-700 border border-green-200 px-3 py-1 text-sm font-medium rounded-md dark:bg-green-900/20 dark:text-green-300 dark:border-green-800'>
          {completedTaskCount} {FilterType.complete}
        </div>
      </div>

      {/* phan filter */}
      <div className='flex gap-2 flex-wrap'>
        {Object.keys(FilterType).map((type) => (
          <Button 
            key={type} 
            variant={filter === type ? "gradient" : "outline"} 
            size="sm" 
            className='capitalize'
            onClick={() => setFilter(type)}
            
          >
            <Filter className='size-4'/>
            {FilterType[type]}
          </Button>
        ))}
      </div>

    </div>
  )
}

export default StatsAndFilter