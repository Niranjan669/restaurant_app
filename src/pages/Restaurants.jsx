import React, { useState } from "react";
import restaurants from "../data/restaurants";
import RestaurantCard from "../components/RestaurantCard";

export default function Restaurants() {
  const [search, setSearch] = useState("");
  const [filterCuisine, setFilterCuisine] = useState("");

  const cuisines = [...new Set(restaurants.map((r) => r.cuisine))];

  const filtered = restaurants.filter((r) => {
    return (
      r.name.toLowerCase().includes(search.toLowerCase()) &&
      (filterCuisine ? r.cuisine === filterCuisine : true)
    );
  });

  return (
    <div style={{ padding: "20px" }}>
      <h1>Restaurants</h1>

      <input
        type="text"
        placeholder="Search restaurants..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={searchStyle}
      />

      <select
        value={filterCuisine}
        onChange={(e) => setFilterCuisine(e.target.value)}
        style={selectStyle}
      >
        <option value="">All Cuisines</option>
        {cuisines.map((c) => (
          <option key={c}>{c}</option>
        ))}
      </select>

      <div style={gridStyle}>
        {filtered.map((res) => (
          <RestaurantCard key={res.id} data={res} />
        ))}
      </div>
    </div>
  );
}

const searchStyle = {
  width: "100%",
  padding: "12px",
  marginTop: "10px",
  borderRadius: "8px",
  border: "1px solid #ccc",
};

const selectStyle = {
  width: "100%",
  padding: "12px",
  marginTop: "10px",
  borderRadius: "8px",
};

const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
  gap: "20px",
  marginTop: "30px",
};
