import React, { use } from 'react'
import PopularCard from './PopularCard'

const popularPromise = fetch('/skills.json')
.then(res => res.json())

function PopularSkill() {

  const popular = use(popularPromise)

  return (
    <div className='max-w-11/12 mx-auto'>
      <h1 className='text-3xl font-bold my-6'>Popular Skills ({popular.length})</h1>
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4'>
        {
          popular.map(p => (
            <PopularCard p={p}></PopularCard>
          ))
        }
      </div>
    </div>
  )
}

export default PopularSkill