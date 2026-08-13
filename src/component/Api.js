import React, { useEffect, useState } from "react";
function Api() {
const [products, setProducts] = useState([]);
useEffect(() => {
fetch("https://fakestoreapi.com/products")
.then((res) => res.json())
.then((data) => setProducts(data));
}, []);
return (
<div>
<h1>Products</h1>
{products.map((item) => (
<div key={item.id}>
<h3>{item.title}</h3>
<p>₹ {item.price}</p>
</div>
))}
</div>
);
}
export default Api;