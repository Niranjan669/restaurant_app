import React from "react";

export default function Home() {
  return (
    <div className="container mt-5">
      <div className="p-5 mb-4 bg-light rounded-3 text-center">
        <h1 className="display-5 fw-bold">Welcome to Restaurant Explorer</h1>
        <p className="lead mt-3">
          Discover and explore top-rated restaurants near you. Search, filter,
          and see separate menu pages for each restaurant.
        </p>
        <hr className="my-4" />
        <p>
          Click on <strong>Restaurants</strong> in the header to start exploring!
        </p>
      </div>
    </div>
  );
}
