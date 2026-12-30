import React from 'react'
import { MoveRight } from 'lucide-react';
const RightCardContent = (props) => {
  return (
     <div className='absolute top-0 left-0 h-full w-full p-10 flex flex-col justify-between' >
   <h2 className='bg-white text-xl rounded-full font-semibold h-12 w-12 flex justify-center items-center'>{props.id}</h2>
   <div>
    <p className='text-lg leading-relaxed text-white mb-14'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Aperiam odit illo est aliquid odio distinctio?</p>
   <div className='flex justify-between'>
    <button className='bg-blue-600 text-white font-medium px-8 py-2 rounded-full '>{props.tag}</button>
    <button className='bg-blue-600 text-white font-medium px-3 py-2 rounded-full '><MoveRight /></button>
   </div>
   </div>
    </div>
  )
}

export default RightCardContent