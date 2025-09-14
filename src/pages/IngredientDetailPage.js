import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function IngredientDetailPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const dish = location.state?.dish;

  if (!dish) return <p>Dish not found.</p>;

  return (
    <div style={{ maxWidth: 700, margin: "auto", padding: 20 }}>
      <button onClick={() => navigate(-1)} style={{ cursor: "pointer", marginBottom: 20 }}>← Back</button>

      <h1>{dish.name}</h1>
      <p>{dish.description}</p>

      <h3>Ingredients:</h3>
      {dish.ingredients && dish.ingredients.length > 0 ? (
        <ul>
          {dish.ingredients.map((ing, index) => (
            <li key={index}>{ing.name} - {ing.quantity}</li>
          ))}
        </ul>
      ) : (
        <p>No ingredients data.</p>
      )}
    </div>
  );
}