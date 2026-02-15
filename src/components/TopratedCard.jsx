import React from 'react'

function TopratedCard({f}) {
  return (
    <div>
        <div className="card bg-base-100">
        <figure className="px-10 pt-10">
            <img
            src={f.image}
            alt="Shoes"
            className="rounded-full"/>
        </figure>
        <div className="card-body items-center text-center">
            <h2 className="card-title">{f.providerName}</h2>
            <div className='flex justify-between w-full'>
                <p>Rating: <span className='text-xl font-bold'>{f.rating}</span></p>
            </div>
            <div className="card-actions">
            </div>
        </div>
        </div>
    </div>
  )
}

export default TopratedCard