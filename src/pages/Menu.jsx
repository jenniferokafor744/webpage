import React from 'react';
import '../style/menu.css';

// A simple dataset of your meals to map through cleanly
const menuItems = [
  {
    id: 1,
    name: "Classic Jollof Rice Box",
    category: "Rice Dishes",
    price: "₦4,500",
    description: "Rich, smokey party Jollof rice served with sweet fried plantains (dolo) and your choice of grilled chicken or beef.",
    tag: "Best Seller"
  },
  {
    id: 2,
    name: "Eforiro & Pounded Yam",
    category: "Soups & Swallows",
    price: "₦5,500",
    description: "Rich, authentic Yoruba vegetable soup cooked in palm oil with stockfish, ponmo, and assorted proteins, served with smooth pounded yam.",
    tag: "Chef's Special"
  },
  {
    id: 3,
    name: "Fisherman Fried Rice",
    category: "Rice Dishes",
    price: "₦5,000",
    description: "Vibrant stir-fried rice tossed with fresh prawns, local fish chunks, mixed vegetables, and sweet spices.",
    tag: "New"
  },
  {
    id: 4,
    name: "Authentic Egusi Soup",
    category: "Soups & Swallows",
    price: "₦5,500",
    description: "Perfectly textured melon-seed soup cooked with rich local spices, bitterleaf, and assorted meat chunks, served with your choice of swallow.",
    tag: ""
  },
  {
    id: 5,
    name: "Creamy Asun Pasta",
    category: "Sides & Fusion",
    price: "₦4,800",
    description: "Spicy, smoke-infused peppered goat meat diced and tossed in a rich, velvety Alfredo pasta cream sauce.",
    tag: "Spicy"
  },
  {
    id: 6,
    name: "Garnished Plantain (Dodo)",
    category: "Sides & Fusion",
    price: "₦1,500",
    description: "A generous side of golden-brown fried sweet plantains tossed in a light spicy pepper onion mix.",
    tag: ""
  }
];

export default function Menu() {
  return (
    <div className="menu-page">
      <div className="menu-container">
        
        {/* Page Header */}
        <header className="menu-header">
          <h1 className="menu-main-title">OUR FRESH WEEKLY MENU</h1>
          <p className="menu-subtitle">
            Select your favorite chef-cooked dishes to build your perfect custom meal box.
          </p>
        </header>

        {/* Menu Grid Container */}
        <div className="menu-grid">
          {menuItems.map((item) => (
            <div key={item.id} className="menu-card">
              
              {/* Optional dynamic badge tags */}
              {item.tag && <span className="menu-badge">{item.tag}</span>}
              
              <div className="menu-card-body">
                <div className="menu-card-header">
                  <h3 className="item-name">{item.name}</h3>
                  <span className="item-price">{item.price}</span>
                </div>
                
                <span className="item-category">{item.category}</span>
                <p className="item-description">{item.description}</p>
                
                <button className="add-to-box-btn">ADD TO BOX</button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
}