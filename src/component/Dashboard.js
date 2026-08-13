import React, { useState } from "react";

function Dashboard() {
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);
  const [likedItems, setLikedItems] = useState([]);
  const [ratings, setRatings] = useState({});
  const styles = {
    page: {
      minHeight: "100vh",
      background: "#f5f7fb",
      fontFamily: "Arial, sans-serif",
    },

    navbar: {
      background: "#0f172a",
      color: "#fff",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "15px 30px",
      position: "sticky",
      top: 0,
    },

    logo: {
      fontSize: "28px",
      fontWeight: "bold",
      color: "#00e5ff",
    },

    menu: {
      display: "flex",
      gap: "20px",
      fontSize: "18px",
      cursor: "pointer",
    },

    searchBox: {
      display: "flex",
      justifyContent: "center",
      marginTop: "30px",
    },

    search: {
      width: "60%",
      padding: "14px",
      borderRadius: "30px",
      border: "2px solid #00bcd4",
      outline: "none",
      fontSize: "16px",
    },

    banner: {
      margin: "30px",
      background: "linear-gradient(90deg,#2563eb,#06b6d4)",
      borderRadius: "20px",
      color: "#fff",
      padding: "40px",
      textAlign: "center",
    },

    categoryTitle: {
      marginLeft: "30px",
      color: "#0f172a",
    },

    categoryRow: {
      display: "flex",
      justifyContent: "center",
      gap: "20px",
      flexWrap: "wrap",
      marginTop: "20px",
    },

    categoryCard: {
      width: "130px",
      background: "#fff",
      padding: "20px",
      borderRadius: "15px",
      textAlign: "center",
      boxShadow: "0 2px 10px rgba(0,0,0,0.15)",
      cursor: "pointer",
      fontSize: "18px",
      fontWeight: "bold",
    },
  };
const addToCart = (product) => {
  setCart([...cart, product]);
  alert(product.name + " added to cart");
};
const toggleLike = (id) => {
  if (likedItems.includes(id)) {
    setLikedItems(likedItems.filter((item) => item !== id));
  } else {
    setLikedItems([...likedItems, id]);
  }
};
const handleRating = (productId, rating) => {
  setRatings({
    ...ratings,
    [productId]: rating,
  });
};
  return (
    <div style={styles.page}>
      <nav style={styles.navbar}>
        <div style={styles.logo}>🛍 ShopSphere</div>

        <div style={styles.menu}>
          <span>🏠 Home</span>
          <span>❤️ Wishlist</span>
          <span>🛒 Cart ({cart.length})</span>
          <span>👤 Profile</span>
        </div>
      </nav>

      <div style={styles.searchBox}>
        <input
          style={styles.search}
          type="text"
          placeholder="🔍 Search Products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div style={styles.banner}>
        <h1>🔥 Mega Sale</h1>
        <h2>Flat 50% OFF on Fashion Collection</h2>
        <p>Limited Time Offer</p>
      </div>

      <h2 style={styles.categoryTitle}>Shop by Category</h2>

      <div style={styles.categoryRow}>
        <div style={styles.categoryCard}>👗 Women</div>
        <div style={styles.categoryCard}>👕 Men</div>
        <div style={styles.categoryCard}>👟 Shoes</div>
        <div style={styles.categoryCard}>⌚ Watches</div>
        <div style={styles.categoryCard}>💻 Electronics</div>
        <div style={styles.categoryCard}>👜 Bags</div>
      </div>
<h2
  style={{
    margin: "30px",
    color: "#0f172a",
  }}
>
  Trending Products
</h2>

<div
  style={{
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: "25px",
    paddingBottom: "30px",
  }}
>
  {[
    {
      id: 1,
      name: "Women's Dress",
      price: 999,
      oldPrice: 1499,
      image: "/images/image1.png",
    },
    {
      id: 2,
      name: "Men's T-Shirt",
      price: 699,
      oldPrice: 999,
      image: "/images/image2.png",
    },
    {
      id: 3,
      name: "Sports Shoes",
      price: 1999,
      oldPrice: 2499,
      image: "/images/image3.png",
    },
    {
      id: 4,
      name: "Smart Watch",
      price: 2499,
      oldPrice: 3499,
      image: "/images/image4.png",
      
    
},
{
    id: 5,
      name: "Bluetooth",
      price: 2000,
      oldPrice: 4567,
      image: "/images/image5.png",
    },
    {
    id: 6,
      name: "lipstick",
      price: 650,
      oldPrice:900,
      image: "/images/image6.png",
    },
  
    {
    id: 7,
      name: "moblie phone",
      price: 15000,
      oldPrice:20000,
      image: "/images/image7.png",
    },

    {
    id: 8,
      name: "Travel Backback",
      price: 2000,
      oldPrice:2500,
      image: "/images/image8.png",
    },

    {
    id: 9,
      name: "face wash",
      price: 250,
      oldPrice:350,
      image: "/images/image9.png",
    }, 
   {
    id: 10,
      name: "Casual shoes",
      price: 500,
      oldPrice:999,
      image: "/images/image10.png",
    },  


  ].map((item) => (
    <div
      key={item.id}
      style={{
        width: "250px",
        background: "#fff",
        borderRadius: "15px",
        overflow: "hidden",
        boxShadow: "0 4px 15px rgba(0,0,0,0.15)",
        transition: "0.3s",
      }}
    >
      <img
        src={item.image}
        alt={item.name}
        style={{
          width: "100%",
          height: "260px",
          objectFit: "cover",
        }}
      />
<div style={{ marginTop: "10px" }}>
  {[1, 2, 3, 4, 5].map((star) => (
    <span
      key={star}
      onClick={() => handleRating(item.id, star)}
      style={{
        cursor: "pointer",
        fontSize: "25px",
        color:
          star <= (ratings[item.id] || 0)
            ? "#FFD700"
            : "#ccc",
      }}
    >
      ★
    </span>
  ))}

  <p style={{ marginTop: "5px" }}>
    Your Rating: {ratings[item.id] || 0}/5
  </p>
</div>
    </div>
  ))}
</div>
    </div>
  );
}

export default Dashboard;