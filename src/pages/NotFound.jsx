import React from 'react'

const NotFound = () => {
  return (
    <div className='flex flex-col items-center justify-center min-h-screen text-center bg-slate-50'>
      <img src="404_NotFound.png" alt="notfound" className='max-w-full mb-6 w-96' />

      <p>Trang ban dang kiem khong tim thay</p>
    <a href="/" className='inline-block px-6 py-3 mt-6 font-medium text-white transition shadow-md bg-primary rounded-2xl hover:bg-primary-dark'>
        Quay lai trang chu</a>


    </div>






  )
}

export default NotFound