import React, { useState } from "react";
import DishCard from "../components/DishCard";
import DISHES from "../data/dishes";
import { useNavigate } from "react-router-dom";

const MEAL_CATEGORIES = ["STARTER", "MAIN COURSE", "DESSERT", "SIDES"];

export default function MenuPage() {
  const [selectedCategory, setSelectedCategory] = useState("STARTER");
  const [searchText, setSearchText] = useState("");
  const [vegFilter, setVegFilter] = useState(true);
  const [nonVegFilter, setNonVegFilter] = useState(true);
  const [selectedDishes, setSelectedDishes] = useState(new Set());

  const navigate = useNavigate();

  // Filter dishes by category and search
  let filteredDishes = DISHES.filter(d => d.mealType === selectedCategory);

  if (searchText.trim() !== "") {
    filteredDishes = filteredDishes.filter(d =>
      d.name.toLowerCase().includes(searchText.trim().toLowerCase())
    );
  }

  filteredDishes = filteredDishes.filter(dish => {
    if (vegFilter && nonVegFilter) return true;
    if (vegFilter && dish.type === "VEG") return true;
    if (nonVegFilter && dish.type === "NON-VEG") return true;
    return false;
  });

  function toggleSelected(id) {
    setSelectedDishes(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) newSet.delete(id);
      else newSet.add(id);
      return newSet;
    });
  }

  function viewIngredients(dish) {
    navigate(`/ingredients/${dish.id}`, { state: { dish } });
  }

  const selectedCountByCategory = MEAL_CATEGORIES.reduce((acc, curr) => {
    acc[curr] = DISHES.filter(d => d.mealType === curr && selectedDishes.has(d.id)).length;
    return acc;
  }, {});

  const totalSelected = selectedDishes.size;

  return (
    <div style={{ maxWidth: 700, margin: "auto", padding: 20 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20, flexWrap: "wrap" }}>
        {MEAL_CATEGORIES.map(category => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            style={{
              padding: "8px 16px",
              borderRadius: 20,
              border: selectedCategory === category ? "3px solid #007bff" : "1px solid #ccc",
              backgroundColor: selectedCategory === category ? "#e6f0ff" : "white",
              fontWeight: selectedCategory === category ? "bold" : "normal",
              cursor: "pointer",
              margin: "4px",
            }}
          >
            {category} ({selectedCountByCategory[category] || 0})
          </button>
        ))}
      </div>

      <input
        type="search"
        placeholder={`Search ${selectedCategory}`}
        value={searchText}
        onChange={e => setSearchText(e.target.value)}
        style={{ width: "100%", padding: 8, borderRadius: 6, border: "1px solid #bbb", marginBottom: 16 }}
      />

      <div style={{ marginBottom: 20 }}>
        <label style={{ marginRight: 16 }}>
          <input type="checkbox" checked={vegFilter} onChange={() => setVegFilter(!vegFilter)} /> Veg
        </label>
        <label>
          <input type="checkbox" checked={nonVegFilter} onChange={() => setNonVegFilter(!nonVegFilter)} /> Non-Veg
        </label>
      </div>

      {filteredDishes.map(dish => (
        <DishCard
          key={dish.id}
          dish={dish}
          isSelected={selectedDishes.has(dish.id)}
          onAddRemove={toggleSelected}
          onViewIngredients={viewIngredients}
        />
      ))}

      {filteredDishes.length === 0 && <p style={{ fontStyle: "italic", color: "#777" }}>No dishes found.</p>}

      <div style={{ marginTop: 30, borderTop: "1px solid #bbb", paddingTop: 20, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>Total selected dishes: <b>{totalSelected}</b></div>
        <button
          style={{
            backgroundColor: "#007bff",
            color: "white",
            border: "none",
            padding: "10px 20px",
            borderRadius: 25,
            cursor: "pointer",
          }}
          onClick={() => alert(`You selected ${totalSelected} dishes`)}
        >
          Continue
        </button> 
      </div>
    </div>
  );
}