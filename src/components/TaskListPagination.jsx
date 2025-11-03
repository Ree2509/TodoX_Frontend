import React from 'react'
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import { cn } from '@/lib/utils'
const TaskListPagination = ({handleNextPage, handlePrevPage, handlePageChange, page, totalPage}) => {

  const generatePages = () => {
    const pages = [];
    if(totalPage <= 5) {
     for (let i = 1; i <= totalPage; i++) {
      pages.push(i);
     } 
    } else{
      if(page < 2){
        pages.push(1,2,3,"...",totalPage)
      } else if(page > totalPage - 1){
        pages.push(1,"...",totalPage - 2, totalPage - 1, totalPage)
      } else{
        pages.push(1,"...", page,"...",totalPage)
      }
    }
    return pages
  };
    

  const pageShows = generatePages();


   return (
    <div className='flex justify-center mt-4'>
    <Pagination>
      <PaginationContent>
        {/* truoc */}
        <PaginationItem>
          <PaginationPrevious  onClick={page === 1 ? undefined : handlePrevPage} 
          className={cn(
           "cursor-pointer", page === 1 && "pointer-events-none opacity-50"
          )}
          />
        </PaginationItem>
      {pageShows.map((p, index) =>(
        <PaginationItem key={index}>
          {p === '...' ? (<PaginationEllipsis/>) : (
            <PaginationLink 
            isActive={p===page} 
            onClick={() =>{ if(p !== page) handlePageChange(p)} }>
            {p}
          </PaginationLink>)}
        </PaginationItem>
      ))}
        {/* sau */}
        <PaginationItem>
          <PaginationNext 
          onClick={page === totalPage ? undefined : handleNextPage} 
          className={cn(
            "cursor-pointer", page === totalPage && "pointer-events-none opacity-50"
          )}
          
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
    </div>
  )
}
export default TaskListPagination