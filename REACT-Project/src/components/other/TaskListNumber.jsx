import React from 'react'

const TaskList = () => {
  return (
    <div className='flex mt-10 justify-baseline gap-5 screen'>
      <div className='px-9 py-6 rounded-xl w-[30%] bg-blue-400'>
        <h2 className='text-3xl font-semibold'>0</h2>
        <h3 className='text-xl font-medium'>New Task</h3>
      </div>
      <div className='px-9 py-6 rounded-xl w-[30%]  bg-green-400'>
        <h2 className='text-3xl font-semibold'>0</h2>
        <h3 className='text-xl font-medium'>New Task</h3>
      </div>
      <div className='px-9 py-6 rounded-xl w-[30%] bg-red-400'>
        <h2 className='text-3xl font-semibold'>0</h2>
        <h3 className='text-xl font-medium'>New Task</h3>
      </div>
      <div className='px-9 py-6 rounded-xl w-[30%]  bg-yellow-400'>
        <h2 className='text-3xl font-semibold'>0</h2>
        <h3 className='text-xl font-medium'>New Task</h3>
      </div>
    </div>
  )
}

export default TaskList
