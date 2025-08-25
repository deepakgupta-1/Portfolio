import React from 'react'
import TechPill from './TechPill'

const Project = ({title, desc, tech}) => {
  return (
    <div className='bg-blue-50 p-6 m-4 max-w-4xl mx-auto rounded-xl shadow-lg'>
      <h1 className='font-semibold text-xl mb-2'> {title}</h1>
      <p className='text-gray-700 mb-4'>
       {desc}      
      </p>
      {tech.map(techItem=><TechPill title ={techItem}/>)}
    </div>
  )
}

export default Project
