import { useContext, useState } from "react";
import "./FoodDisplay.css";
import FoodItem from "../FoodItem/FoodItem";
import { StoreContext } from "../../context/StoreContext";
import { menu_list } from "../../assets/assets";

const FoodDisplay = () => {
  const { food_list } = useContext(StoreContext);
  const [category, setCategory] = useState("All");

  return (
    <div className="food-display">
      <h2>Top dishes for you</h2>
      
      {/* Category Filter */}
      <div className="food-display-categories">
        <div 
          className={`category-item ${category === "All" ? "active" : ""}`}
          onClick={() => setCategory("All")}
        >
          <p>All</p>
        </div>
        {menu_list.map((item, index) => (
          <div 
            key={index}
            className={`category-item ${category === item.menu_name ? "active" : ""}`}
            onClick={() => setCategory(item.menu_name)}
          >
            <img src={item.menu_image} alt={item.menu_name} />
            <p>{item.menu_name}</p>
          </div>
        ))}
      </div>

      {/* Food Items Grid */}
      <div className="food-display-list">
        {food_list
          .filter(item => category === "All" || item.category === category)
          .map((item, index) => (
            <FoodItem
              key={index}
              id={item._id}
              name={item.name}
              description={item.description}
              price={item.price}
              image={item.image}
            />
          ))
        }
      </div>
    </div>
  );
};

export default FoodDisplay;
