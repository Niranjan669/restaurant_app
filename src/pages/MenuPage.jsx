import React from "react";
import { useParams } from "react-router-dom";
import restaurants from "../data/restaurants";

export default function MenuPage() {
  const { id } = useParams();
  const restaurant = restaurants.find((r) => r.id == id);

  if (!restaurant) {
    return <h2 style={{ padding: "20px" }}>Restaurant not found.</h2>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>{restaurant.name} – Menu</h1>
      <p>{restaurant.cuisine} • ⭐ {restaurant.rating}</p>
      <p>{restaurant.address}</p>

      <h2 style={{ marginTop: "20px" }}>Available Dishes</h2>
      <ul>
        {restaurant.menu.map((item, i) => (
          <li key={i} style={{ fontSize: "18px", marginTop: "10px" }}>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
