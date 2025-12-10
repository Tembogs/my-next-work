import React from "react";

export default 

async function ReviewsPage({ params }) {
  const {aboutId, reviewsId} = params;
  return (
    <div>
      <h1>Reviews for About ID: {reviewsId}</h1>
      <p>Here you can find reviews related to the about section with ID: {aboutId}.</p>
    </div>
  
  );
}