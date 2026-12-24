import React from 'react'
import RightCard from './RightCard'

const RightContent = (props) => {
  return (
    <div className='h-full rounded-4xl overflow-x-auto  flex flex-nowrap gap-10 p-6 w-2/3 '> 
    {props.users.map(function(el,idx){
return <RightCard key={idx} id={idx +1 } img={el.img} tag={el.tag}/>
    })}
    </div>
  )
}

export default RightContent