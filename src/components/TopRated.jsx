import React, { useEffect, useState } from 'react'
import TopratedCard from './TopratedCard'

function TopRated() {

    const [skills,setSkills] = useState([])

    useEffect(() => {
        fetch('/skills.json')
        .then(res => res.json())
        .then(data => setSkills(data))
    },[])

    const filteredSkills = skills.filter(skill => skill.rating >= 4.7);

  return (
    <div className='my-16 max-w-11/12 mx-auto bg-yellow-50'>
        <h1 className='text-3xl font-bold text-center'>Top Rated Provider</h1>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4'>
            {
                filteredSkills.map(f => (
                    <TopratedCard f={f}></TopratedCard>
                ))
            }
        </div>
    </div>
  )
}

export default TopRated