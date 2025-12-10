import React from 'react'

export default
async function AboutId({ params }) {
  const aboutId = params.aboutId
  return (
    <h1>
      product details {aboutId}
    </h1>
  )
}