import React, { useState } from 'react'
import {useDispatch} from 'react-redux'
import { setQuery } from '../redux/features/searchSlice';
const SearchBar = () => {
    const dispatch = useDispatch()
    const [text, setText] = useState('');
    const submitHandler = (e)=>{
        e.preventDefault()
        dispatch(setQuery(text))
        setText('')
    }
  return (
    <div>
        <form onSubmit={(e)=>{
            submitHandler(e)
        }} className='flex gap-5 p-10'>
            <input 
            value={text}
            onChange={(e=>{
                setText(e.target.value)
            })}
            required className='w-full px-4 py-2 border-2 text-xl rounded outline-none' 
            type="text" placeholder='Search anything....'/>
            <button className='active:scale-95 cursor-pointer px-4 py-2 border-2 text-xl rounded outline-none'>Search</button>
        </form>
    </div>
  )
}

export default SearchBar
