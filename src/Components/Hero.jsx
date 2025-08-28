import React, { useState } from "react";
import "./Hero.css";

const Hero = () => {
  const menu = {
    chicken: [
      { name: "Chicken Karahi (half)", price: 1200 },
      { name: "Chicken Biryani (single plate)", price: 350 },
      { name: "Chicken Tikka (per piece)", price: 300 },
      { name: "Chicken Handi (half)", price: 1100 },
      { name: "Chicken Chowmein", price: 450 },
    ],
    beef: [
      { name: "Beef Nihari", price: 300 },
      { name: "Beef Seekh Kabab", price: 300 },
      { name: "Beef Pulao (half kg)", price: 370 },
      { name: "Mongolian Beef", price: 1600 },
      { name: "Beef Steak", price: 2500 },
    ],
    salad: [
      { name: "Russian Salad", price: 350 },
      { name: "Fresh Green Salad", price: 150 },
      { name: "Chicken Macaroni Salad", price: 400 },
      { name: "Coleslaw", price: 100 },
      { name: "Fruit Chaat", price: 250 },
    ],
    sabzi: [
      { name: "Palak Paneer", price: 450 },
      { name: "Aloo Matar", price: 350 },
      { name: "Mix Sabzi", price: 400 },
      { name: "Bhindi Masala", price: 380 },
      { name: "Daal Fry", price: 300 },
    ],
    Roti: [
      { name: "Tandoori Roti", price: 20 },
      { name: "Roghni Naan ", price: 60 },
      { name: "Garlic Naan", price: 80 },
      { name: "Cheese Naan", price: 150 },
      { name: "Plain Paratha ", price: 50 },
    ],
    Drinks:[
      {name:"Mineral Water",price:60},
      {name:"Cold Drink",price:100},
      {name:"Fresh Lime",price:120},
      {name:"Mango Shake",price:200},
      {name:"chai",price:80},
    ]
  
  };

  const [selectedItems, setSelectedItems] = useState({
    chicken: [],
    beef: [],
    salad: [],
    sabzi: [],
    roti: [],
    drinks: [],
  });

  const [totalBill, setTotalBill] = useState(null);
  const [discountedBill, setDiscountedBill] = useState(null);

  const handleSelect = (item, category) => {
    setSelectedItems({
      ...selectedItems,
      [category]: [...selectedItems[category], item],
    });
  };

  const calculateTotal = () => {
    const total = Object.values(selectedItems)
      .flat()
      .reduce((acc, item) => acc + item.price, 0);
    setTotalBill(total);
    setDiscountedBill(null); 
  };

  const applyDiscount = () => {
    if (totalBill !== null) {
      const discounted = totalBill * 0.9; 
      setDiscountedBill(Math.round(discounted));
    }
  };

  const renderDropdown = (title, items, category) => (
    <div className="dropdown mb-3" key={category}>
      <button
        className="btn  dropdown-toggle"
        type="button"
        data-bs-toggle="dropdown"
        aria-expanded="false"
      >
        {title}
      </button>
      <ul className="dropdown-menu">
        {items.map((dish, index) => (
          <li key={index}>
            <button
              className="dropdown-item"
              onClick={() => handleSelect(dish, category)}
            >
              {dish.name} – Rs {dish.price}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <div className="hero-container">
 
      {renderDropdown(" Chicken Dishes", menu.chicken, "chicken")}
      {renderDropdown(" Beef Dishes", menu.beef, "beef")}
      {renderDropdown(" Salads", menu.salad, "salad")}
      {renderDropdown(" Vegetables", menu.sabzi, "sabzi")}
      {renderDropdown(" Roti", menu.Roti, "roti")}
      {renderDropdown(" Drinks", menu.Drinks, "drinks")}

      <div className="bill-section mt-4">
        <h5>🧾 Selected Items</h5>

       <div className="select-item-container">
         <div className="category-headings">
          {Object.keys(selectedItems).map(
            (category) =>
              selectedItems[category].length > 0 && (
                <span key={category} className="category-title">
                  {category === "chicken" && "Chicken Dish"}
                  {category === "beef" && "Beef Dish"}
                  {category === "salad" && "Salad"}
                  {category === "sabzi" && "Sabzi"}
                  {category === "roti" && "Roti"}
                  {category === "drinks" && "Drinks"}
                </span>
              )
          )}
        </div>

      <div className="select-category">
          {Object.entries(selectedItems).map(
          ([category, items]) =>
            items.length > 0 && (
              <ul key={category}>
                {items.map((item, i) => (
                  <li key={i}>
                    {item.name} – Rs {item.price}
                  </li>
                ))}
              </ul>
            )
        )}

      </div>
       </div>
        <button className="btn btn-success mt-3" onClick={calculateTotal}>
          Calculate Total Bill
        </button>

        {totalBill !== null && (
          <>
            <h4 className="mt-3"> Total Bill: Rs {totalBill}</h4>
            
            <button 
              className="btn btn-warning mt-2" 
              onClick={applyDiscount}
            >
              Apply 10% Discount
            </button>

            {discountedBill !== null && (
              <div className="mt-3">
                <h4 style={{textDecoration: 'line-through', color: '#666'}}>
                  Original: Rs {totalBill}
                </h4>
                <h4 >
                   Discounted Total: Rs {discountedBill}
                </h4>
                <p>
                  You saved: Rs {totalBill - discountedBill}
                </p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Hero;