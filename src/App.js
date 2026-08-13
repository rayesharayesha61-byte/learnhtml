// // import React from "react";
// // import FirstFile from "./component/FirstFile";
// // import Counter from "./component/Counter";
// // import Oneway from "./component/Oneway";
// // import Parent from "./component/Parent";
// // import Welcome from "./component/Welcome";
// // import Mui from "./component/Mui";
// // function App(){
// // //  const element = (
// // //             <div className="greeting">
// // //                 <h1>Hello</h1>
// // //                 <p>This is without JSX</p>
// // //             </div>
// // //         );
// //   // const msg="learn react";
// //   return(
// //     <div>
// //   {/* <FirstFile text={msg} />
// //   <Counter /> */}
// //  {/* <Oneway text={msg} />
// //  <Parent message="welcome" /> */}
// //  {/* <Welcome /> */}
// //  {/* {element} */}
// //  {/* <Mui /> */}

// //  <FirstFile />
// //     </div>
// //   )
// // }
// // export default App;
// // // import React from 'react';
// // // import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
// // // import Home from './component/Home';
// // // import About from './component/About';

// // // export default function App() {
// // //   return (
// // //     <BrowserRouter>
// // //       <nav style={{ margin: 20 }}>
// // //         <Link to="/" style={{ marginRight: 10 }}>Home</Link>
// // //         <Link to="/about">About</Link>
// // //       </nav>

// // //       <Routes>
// // //         <Route path="/" element={<Home />} />
// // //         <Route path="/about" element={<About />} />


// // //       </Routes>
// // //     </BrowserRouter>
// // //   );
// // // }
// // import React from 'react';
// // import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

// // import Home from './component/Home';
// // import About from './component/About';


// // export default function App() {
// //   return (
// //     <BrowserRouter>

// //       {/* Header */}
// //       <nav
// //         style={{
// //           backgroundColor: '#1976d2',
// //           padding: '15px',
// //           display: 'flex',
// //           gap: '20px',
// //           alignItems: 'center'
// //         }}
// //       >
// //         <Link
// //           to="/"
// //           style={{
// //             color: 'white',
// //             textDecoration: 'none',
// //             fontSize: '18px',
// //             fontWeight: 'bold'
// //           }}
// //         >
// //           Home
// //         </Link>

// //         <Link
// //           to="/about"
// //           style={{
// //             color: 'white',
// //             textDecoration: 'none',
// //             fontSize: '18px',
// //             fontWeight: 'bold'
// //           }}
// //         >
// //           About
// //         </Link>
// //       </nav>

// //       {/* Routes */}
// //       <Routes>
// //         <Route path="/" element={<Home />} />
// //         <Route path="/about" element={<About />} />

// //       </Routes>

// //     </BrowserRouter>
// //   );
// // }
// // import React from 'react';
// // import { BrowerRouter, Routes, Route, Link } from 'react-router-dom';
// // import Home from './component/Home';
// // import About from './component/About';
// // export default function App() {
// //   return (
// //     <BrowerRouter>
// //       <nav style={{ margin: 20 }}>
// //         <Link to="/" style={{ marginRight: 10 }}>Home</Link>
// //         <Link to="/about">About</Link>
// //       </nav>
// //       <Routes>
// //         <Route path="/" element={<Home />} />
// //         <Route path="/about" element={<About />} />
// //       </Routes>
// //     </BrowerRouter>
// //   )
// // }
// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Login from "./component/Login";
// import Register from "./component/Register";
// import Dashboard from "./component/Dashboard";
// import Clock from "./component/Clock";
// import ChangePassword from "./component/ChangePassword";

// function App() {
//   return (
//     <BrowserRouter>
//       <Routes>
//         <Route path="/" element={<Login />} />
//         <Route path="/register" element={<Register />} />
//         <Route path="/dashboard" element={<Dashboard />} />
//               <Route path="/change-password" element={<ChangePassword />} />
//                     <Route path="/clock" element={<Clock />} />
//       </Routes>
//     </BrowserRouter>
//   );
// }

// export default App;
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
function App() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);
  const [likedItems, setLikedItems] = useState([]);
  const [ratings, setRatings] = useState({});
  const [showProfile, setShowProfile] = useState(false);
  const products = [
  // your products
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
];

const filteredProducts = products.filter((item) =>
  item.name.toLowerCase().includes(search.toLowerCase())
);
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
          <div style={{ position: "relative" }}>
  <span
    onClick={() => setShowProfile(!showProfile)}
    style={{ cursor: "pointer" }}
  >
    👤 Profile
  </span>

  {showProfile && (
    <div
      style={{
        position: "absolute",
        top: "35px",
        right: 0,
        background: "#fff",
        color: "#000",
        width: "170px",
        borderRadius: "8px",
        boxShadow: "0 0 10px rgba(0,0,0,0.2)",
      }}
    >
      <div
        style={{ padding: "12px", cursor: "pointer" }}
        onClick={() => navigate("/change-password")}
      >
        🔑 Change Password
      </div>

      <div
        style={{ padding: "12px", cursor: "pointer", color: "red" }}
        onClick={() => navigate("/clock")}
      >
        🚪 Logout
      </div>
    </div>
  )}
</div>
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
    
  {filteredProducts.map((item) => (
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
      <div
      name={item.name}> </div>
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

export default App;
// import React, { useState } from "react";
// import Headers from "./component/Headers";

// import {
//   Drawer,
//   List,
//   ListItem,
//   ListItemText,
//   Toolbar,
//   Box,
//   Typography,
// } from "@mui/material";

// export default function App() {
//   const [sidebarOpen, setSidebarOpen] = useState(false);

//   const toggleSidebar = () => {
//     setSidebarOpen(!sidebarOpen);
//   };

//   return (
//     <>
//       {/* Header */}
//       <Headers toggleSidebar={toggleSidebar} />

//       {/* Sidebar */}
//       <Drawer
//         anchor="left"
//         open={sidebarOpen}
//         onClose={toggleSidebar}
//       >
//         <Box sx={{ width: 250 }}>
//           <Toolbar />
//           <List>
//             <ListItem button>
//               <ListItemText primary="Dashboard" />
//             </ListItem>

//             <ListItem button>
//               <ListItemText primary="Profile" />
//             </ListItem>

//             <ListItem button>
//               <ListItemText primary="Settings" />
//             </ListItem>
//           </List>
//         </Box>
//       </Drawer>

//       {/* Main Content */}
//       <Box sx={{ p: 3, mt: 8 }}>
//         <Typography variant="h4">
//           Welcome to Rohil Tech
//         </Typography>

//         <Typography sx={{ mt: 2 }}>
//           This is your dashboard page.
//         </Typography>
//       </Box>
//     </>
//   );
// }
// import React, { useState } from "react";
// import { Link } from "react-router-dom";
// import Headers from "./component/Headers";
// import Orders from "./component/Orders";
// import {
//   Drawer,
//   List,
//   ListItem,
//   ListItemText,
//   Toolbar,
//   Box,
//   Typography,
// } from "@mui/material";

// export default function App() {
//   const [sidebarOpen, setSidebarOpen] = useState(false);

//   const toggleSidebar = () => {
//     setSidebarOpen(!sidebarOpen);
//   };

//   return (
//     <>
//       {/* Header */}
//       <Headers toggleSidebar={toggleSidebar} />

//       {/* Sidebar */}
//       <Drawer anchor="left" open={sidebarOpen} onClose={toggleSidebar}>
//         <Box sx={{ width: 250 }}>
//           <Toolbar />

//           <List>
//             <ListItem button component={Link} to="/dashboard">
//               <ListItemText primary="Dashboard" />
//             </ListItem>

//             <ListItem button component={Link} to="/orders">
//               <ListItemText primary="Orders" />
//             </ListItem>

//             <ListItem button component={Link} to="/settings">
//               <ListItemText primary="Settings" />
//             </ListItem>
//           </List>
//         </Box>
//       </Drawer>

//       {/* Main Content */}
//       <Box sx={{ p: 3, mt: 8 }}>
//         <Typography variant="h4">
//           Welcome to Rohil Tech
//         </Typography>

//         <Typography sx={{ mt: 2 }}>
//           This is your dashboard page.
//         </Typography>
//       </Box>
//     </>
//   );
// }
// import React from "react";
// import { useFormik } from "formik";
// import * as Yup from "yup";

// function App() {

//   const formik = useFormik({
//     initialValues: {
//       name: "",
//       email: ""
//     },

//     validationSchema: Yup.object({
//       name: Yup.string()
//         .required("Name is required"),

//       email: Yup.string()
//         .email("Invalid email")
//         .required("Email is required")
//     }),

//     onSubmit: (values) => {
//       console.log(values);
//     }
//   });

//   return (
//     <form onSubmit={formik.handleSubmit}>

//       <input
//         type="text"
//         name="name"
//         placeholder="Enter Name"
//         onChange={formik.handleChange}
//         value={formik.values.name}
//       />

//       <p>{formik.errors.name}</p>

//       <input
//         type="email"
//         name="email"
//         placeholder="Enter Email"
//         onChange={formik.handleChange}
//         value={formik.values.email}
//       />

//       <p>{formik.errors.email}</p>

//       <button type="submit">
//         Submit
//       </button>

//     </form>
//   );
// }

// export default App;