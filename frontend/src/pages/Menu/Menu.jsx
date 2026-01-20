import React, { useContext, useState } from 'react'
import './Menu.css'
import { StoreContext } from '../../context/StoreContext'
import FoodItem from '../../components/FoodItem/FoodItem'
import { menu_list } from '../../assets/assets'

const Menu = () => {
  const { food_list } = useContext(StoreContext)
  const [category, setCategory] = useState("All")

  return (
    <div className='menu-page'>
      <div className='menu-header'>
        <h1>Our Menu</h1>
        <p>Explore our delicious collection of dishes</p>
      </div>

      <div className='menu-container'>
        {/* Category Filter */}
        <div className='menu-categories'>
          <div 
            className={`category-btn ${category === "All" ? "active" : ""}`}
            onClick={() => setCategory("All")}
          >
            All Dishes
          </div>
          {menu_list.map((item, index) => (
            <div 
              key={index}
              className={`category-btn ${category === item.menu_name ? "active" : ""}`}
              onClick={() => setCategory(item.menu_name)}
            >
              <img src={item.menu_image} alt={item.menu_name} />
              <span>{item.menu_name}</span>
            </div>
          ))}
        </div>

        {/* Food Items Grid */}
        <div className='menu-items'>
          <h2>{category === "All" ? "All Dishes" : category}</h2>
          <div className='food-grid'>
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
          {food_list.filter(item => category === "All" || item.category === category).length === 0 && (
            <p className='no-items'>No items available in this category</p>
          )}
        </div>
      </div>
    </div>
  )
}

export default Menu
