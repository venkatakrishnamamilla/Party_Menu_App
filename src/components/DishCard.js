import React from "react";

export default function DishCard({ dish, isSelected, onAddRemove, onViewIngredients }) {
  return (
    <div style={{
      display: "flex", border: "1px solid #ccc", borderRadius: 8,
      padding: 12, marginBottom: 12, backgroundColor: isSelected ? "#d0ebff" : "#fafafa",
    }}>
      <div style={{ width: 80, height: 80, backgroundColor: "#eee", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center" }}>
        {dish.image ? (<img src={dish.image} alt={dish.name} style={{ width: "100%", height: "100%", borderRadius: 6, objectFit: 'cover' }} />)
          : (<span style={{ color: "#777" }}>No Image</span>)}
      </div>
      <div style={{ marginLeft: 12, flexGrow: 1 }}>
        <h3 style={{ margin: 0 }}>{dish.name}</h3>
        <p style={{ marginTop: 6, marginBottom: 6, color: "#555" }}>{dish.description}</p>
        <div style={{ display: "flex", justifyContent: "space-between", maxWidth: 300 }}>
          <button onClick={() => onAddRemove(dish.id)} style={{
            backgroundColor: "#007bff", color: "white", border: "none",
            borderRadius: 20, padding: "6px 16px", cursor: "pointer",
          }}>
            {isSelected ? "Remove" : "Add"}
          </button>
          <button onClick={() => onViewIngredients(dish)} style={{
            backgroundColor: "transparent", border: "none", color: "#007bff",
            cursor: "pointer",
          }}>
            Ingredient
          </button>
        </div>
      </div>
    </div>
  );
}