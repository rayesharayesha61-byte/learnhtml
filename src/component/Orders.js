// import React, { useEffect, useState } from 'react';
// import axios from 'axios';
// import {
//   Box,
//   Typography,
//   CircularProgress,
//   Alert,
//   Paper,
//   Grid,
// } from '@mui/material';

// const Orders = () => {
//   const [orders, setOrders] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const fetchOrders = async () => {
//       try {
//         const response = await axios.get('https://fakeapi.net/orders');
//         setOrders(response.data.data); // access the "data" key from your response
//       } catch (err) {
//         setError(err.message || 'Something went wrong');
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchOrders();
//   }, []);

//   return (
//     <Box>
//       <Typography variant="h4" gutterBottom>
//         Orders
//       </Typography>

//       {loading && <CircularProgress />}
//       {error && <Alert severity="error">{error}</Alert>}

//       {!loading && !error && (
//         <>
//           {orders.length === 0 ? (
//             <Typography>No orders found.</Typography>
//           ) : (
//             <Grid container spacing={2}>
//               {orders.map((order) => (
//                 <Grid item xs={12} md={6} key={order.id}>
//                   <Paper elevation={3} style={{ padding: '16px' }}>
//                     <Typography variant="h6">Order #{order.id}</Typography>
//                     <Typography>User ID: {order.userId}</Typography>
//                     <Typography>Status: {order.status}</Typography>
//                     <Typography>
//                       Total Amount: ${order.totalAmount.toFixed(2)}
//                     </Typography>
//                     <Typography>Order Date: {order.orderDate}</Typography>
//                     <Typography>
//                       Delivery Date:{' '}
//                       {order.deliveryDate ? order.deliveryDate : 'Pending'}
//                     </Typography>
//                     <Typography sx={{ mt: 1 }}>Products:</Typography>
//                     <ul>
//                       {order.products.map((product, index) => (
//                         <li key={index}>
//                           Product ID: {product.productId}, Quantity:{' '}
//                           {product.quantity}
//                         </li>
//                       ))}
//                     </ul>
//                   </Paper>
//                 </Grid>
//               ))}
//             </Grid>
//           )}
//         </>
//       )}
//     </Box>
//   );
// };

// export default Orders;
import React, { useEffect, useState } from "react";

function Orders() {

  const [products, setProducts] = useState([]);

  useEffect(() => {

    fetch("https://fakestoreapi.com/products")
      .then((response) => response.json())
      .then((data) => setProducts(data));

  }, []);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>

      <h2 style={{ textAlign: "center" }}>
        Fake Store Products
      </h2>

      <table
        border="1"
        cellPadding="10"
        cellSpacing="0"
        width="100%"
        style={{ borderCollapse: "collapse", background: "#fff" }}
      >

        <thead style={{ background: "#333", color: "white" }}>
          <tr>
            <th>ID</th>
            <th>Image</th>
            <th>Title</th>
            <th>Price</th>
            <th>Category</th>
          </tr>
        </thead>

        <tbody>

          {products.map((product) => (
            <tr key={product.id}>

              <td>{product.id}</td>

              <td>
                <img
                  src={product.image}
                  alt=""
                  width="60"
                  height="60"
                  style={{ objectFit: "contain" }}
                />
              </td>

              <td>{product.title}</td>

              <td>${product.price}</td>

              <td>{product.category}</td>

            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
}

export default Orders;