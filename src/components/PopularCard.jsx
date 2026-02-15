import React from 'react'
import { Link } from 'react-router'

function PopularCard({p}) {
  return (
    <>
        <div className="card bg-gray-900 w-86 shadow-sm rounded-xl">
        <figure className="px-10 pt-10">
            <img
            src={p.image}
            alt="Shoes"
            className="rounded-xl" />
        </figure>
        <div className="card-body items-center text-center">
            <h2 className="card-title text-white">{p.skillName}</h2>
            <div className='flex justify-between w-full'>
                <p className='text-white'>Rating: <span className='text-xl font-bold '>{p.rating}</span></p>
                <p className='text-white'>Price: <span className='text-xl font-bold'>${p.price}</span></p>
            </div>
            <div className="card-actions">
            <Link to={`/details/${p.skillId}`} className="btn btn-primary text-white">View Details</Link>
            </div>
        </div>
        </div>
    </>
  )
}

export default PopularCard