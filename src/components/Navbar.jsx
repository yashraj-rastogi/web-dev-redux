import React from 'react'
import {Link} from 'react-router-dom'


const Navbar = () => {
  return (
      <div className='flex justify-between items-center bg-blue-800 px-10 py-6 '>
            <h2 className='text-2xl'>Media Search</h2>
            <div className='flex gap-5 items-center text-xl'>
                <Link className='text-large bg-blue-500 py-2 px-3 rounded active:scale-95' to='/'>Search</Link>
                <Link className='text-large bg-blue-500 py-2 px-3 rounded active:scale-95' to='/collection'>Collection</Link>
            </div>
        </div>
  )
}

export default Navbar
