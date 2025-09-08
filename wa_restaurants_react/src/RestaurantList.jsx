import React, { useState } from 'react';
import RestaurantCard from './RestaurantCard';
import './RestaurantList.css'; // Import your CSS file

function RestaurantList() {

  const [restaurants, setRestaurants] = useState([
    {
      id: 1,
      imageUrl: '/images/cheese_burger.jpg',
      name: restaurant_name,
      averageRating: rating,
      reviewCount: review_count,
      cuisine: cuisine,
      priceRange: price_range,
      address: address
    },
    {
        id: 2,
        imageUrl: '/images/cheese_burger.jpg',
        name: restaurant_name,
        averageRating: rating,
        reviewCount: review_count,
        cuisine: cuisine,
        priceRange: price_range,
        address: address
      }
  ]) 

  
    
  return (
    <div className="restaurant-list-container">
      <div className="side-panel">
        <h3>Actions</h3>
        <button onClick={() => {}}>Add Rating</button>
        {/* Add more action buttons here */}
      </div>
      <div className="restaurant-list">
        {restaurants.map((restaurant) => (
          <RestaurantCard key={restaurant.id} restaurant={restaurant} />
        ))}
      </div>
    </div>
  );
}

export default RestaurantList;