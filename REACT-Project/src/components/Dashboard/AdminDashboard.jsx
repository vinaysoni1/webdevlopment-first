import React from 'react'
import Header from '../other/Header'

const AdminDashboard = () => {
  return (
    <div className='h-screen w-full p-10'>
        <Header/>
        <div>
            <form>
                <h3>Task Tittle</h3>
                <input type="text" placeholder='make a your Design' />
                <h3>Description</h3>
                <textarea className='border-2' name="" id="" ></textarea>
            </form>
        </div>
      
    </div>
  )
}

export default AdminDashboard
