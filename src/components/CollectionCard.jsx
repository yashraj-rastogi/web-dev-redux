import React from 'react'
import { useDispatch } from 'react-redux';
import { removeCollection } from '../redux/features/collectionSlice';

const CollectionCard = ({item}) => {

    const dispatch = useDispatch()
    const removeFromCollection = (item) =>{
        dispatch(removeCollection(item.id))
    }

  return (
    <div className='w-[17vw] relative h-80 bg-white rounded-xl overflow-hidden'>
      <div className='h-[95%]'>
        {item.type == 'photo' ? <img className='h-full w-full object-cover object-center' src={item.src} alt="" /> : ''}
        {item.type == 'video' ? <video className='h-full w-full object-cover object-center' src={item.src} autoPlay loop muted></video> : ''}
      </div>
      <div id='bottom' className='flex justify-between items-center gap-2 text-white w-full px-5 py-5 absolute bottom-0'>
        <p className='text-lg font-semibold capitalize h-13 overflow-hidden'>{item.title}</p>
        <button onClick={() => removeFromCollection(item)}
        className='bg-indigo-600 px-3 py-1 text-white rounded font-medium cursor-pointer'>
          Remove</button>
      </div>
    </div>
  )
}

export default CollectionCard
