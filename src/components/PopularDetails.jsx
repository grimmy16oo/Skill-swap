import React, { useEffect, useState } from 'react'
import { Link, useLoaderData, useParams } from 'react-router'
import Navbar from './Navbar'

function PopularDetails() {
  const data = useLoaderData()
  const { id } = useParams()
  const [skillDetails, setSkillDetails] = useState(null)

  useEffect(() => {
    const singleSkill = data.find(d => d.skillId == id)
    setSkillDetails(singleSkill)
  }, [data, id])

  return (
    <div>
      <Navbar></Navbar>
      <div className="max-w-7xl mx-auto px-4">
        <div className="bg-white rounded-3xl shadow-xl my-14 overflow-hidden">

          {/* Header */}
          <div className="bg-gradient-to-r from-amber-100 to-red-100 p-6">
            <div className="flex flex-wrap gap-3 mb-4">
              <span className="px-4 py-1 rounded-full bg-amber-300 text-sm font-semibold">
                {skillDetails?.category}
              </span>
              <span className="px-4 py-1 rounded-full bg-red-300 text-sm font-semibold">
                {skillDetails?.skillName}
              </span>
            </div>

            <h2 className="text-4xl font-extrabold text-gray-800">
              {skillDetails?.providerName}
            </h2>
          </div>

          {/* Body */}
          <div className="p-6 space-y-6">
            <p className="text-lg text-gray-700 leading-relaxed">
              {skillDetails?.description}
            </p>

            {skillDetails?.image && (
              <img
                src={skillDetails.image}
                alt={skillDetails.skillName}
                className="w-full object-cover rounded-2xl shadow-md"
              />
            )}

            {/* Contact */}
            <div className="border-t pt-6">
              <h3 className="text-2xl font-bold mb-3">Contact</h3>
              <div className="space-y-1 text-gray-700">
                <p>
                  <span className="font-semibold">Email:</span>{' '}
                  {skillDetails?.providerEmail}
                </p>
                <p>
                  <span className="font-semibold">Slots available:</span>{' '}
                  {skillDetails?.slotsAvailable}
                </p>
              </div>
              <div className='my-8 text-center'>
                <Link to="/" className="px-6 py-3 rounded-full bg-gradient-to-r from-amber-400 to-red-400 text-black font-semibold shadow-md hover:shadow-lg">
                ← Back to provider
              </Link>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default PopularDetails
