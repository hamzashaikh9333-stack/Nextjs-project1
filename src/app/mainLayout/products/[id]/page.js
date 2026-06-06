import React from 'react'

const page = async ({params}) => {
    const {id} = await params
    console.log(id)
  return (
    <div>
      <h1 className="text-3xl font-bold text-center mt-10">Product ID: {id}</h1>
    </div>
  )
}

export default page
