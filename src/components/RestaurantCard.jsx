import React from "react";
import { Link } from "react-router-dom";

export default function RestaurantCard({ data }) {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: "10px",
        overflow: "hidden",
        boxShadow: "0 0 10px rgba(0,0,0,0.1)",
      }}
    >
      <img
        src={data.image}
        alt={data.name}
        style={{ width: "100%", height: "180px", objectFit: "cover" }}
      />

      <div style={{ padding: "15px" }}>
        <h2>{data.name}</h2>
        <p>{data.cuisine} • ⭐ {data.rating}</p>
        <p>{data.address}</p>

        <Link
          to={`/menu/${data.id}`}
          style={{
            display: "inline-block",
            marginTop: "10px",
            padding: "10px 15px",
            background: "#222",
            color: "white",
            borderRadius: "6px",
            textDecoration: "none",
          }}
        >
          View Menu →
        </Link>
      </div>
    </div>
  );
}
