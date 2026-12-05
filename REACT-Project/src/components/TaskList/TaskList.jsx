import React from 'react'

const TaskList = () => {
    return (
        <div id='tasklist' className='h-[65%] overflow-x-auto flex items-center gap-5 justify-start flex-nowrap w-full py-5 mt-10'>
            <div className=' shrink-0 h-full w-[30%] p-2 bg-red-400 rounded-xl'>
                <div className='flex justify-between items-center'>
                    <h3 className='bg-red-600 px-3 py-1 rounded text-sm'>High</h3>
                    <h4 className='text-sm'>20 feb 2024</h4>
                </div>
                <h2 className='mt-2 text-lg font-semibold'>Make a YouTube Video</h2>
                <p className='text-xs mt-1'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Veniam tempora ex, sint labore quod sunt.</p>
            </div>

            <div className=' shrink-0 h-full w-[30%] p-2 bg-blue-400 rounded-xl'>
                <div className='flex justify-between items-center'>
                    <h3 className='bg-red-600 px-3 py-1 rounded text-sm'>High</h3>
                    <h4 className='text-sm'>20 feb 2024</h4>
                </div>
                <h2 className='mt-2 text-lg font-semibold'>Make a YouTube Video</h2>
                <p className='text-xs mt-1'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Veniam tempora ex, sint labore quod sunt.</p>
            </div>

            <div className=' shrink-0 h-full w-[30%] p-2 bg-green-400 rounded-xl'>
                <div className='flex justify-between items-center'>
                    <h3 className='bg-red-600 px-3 py-1 rounded text-sm'>High</h3>
                    <h4 className='text-sm'>20 feb 2024</h4>
                </div>
                <h2 className='mt-2 text-lg font-semibold'>Make a YouTube Video</h2>
                <p className='text-xs mt-1'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Veniam tempora ex, sint labore quod sunt.</p>
            </div>

            <div className=' shrink-0 h-full w-[30%] p-2 bg-yellow-400 rounded-xl'>
                <div className='flex justify-between items-center'>
                    <h3 className='bg-red-600 px-3 py-1 rounded text-sm'>High</h3>
                    <h4 className='text-sm'>20 feb 2024</h4>
                </div>
                <h2 className='mt-2 text-lg font-semibold'>Make a YouTube Video</h2>
                <p className='text-xs mt-1'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Veniam tempora ex, sint labore quod sunt.</p>
            </div>


        </div>
    )
}

export default TaskList;
