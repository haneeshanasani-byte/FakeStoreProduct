import React, { useState, useEffect } from 'react';
import axios from 'axios';

function FakeStoreProducts() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get('https://fakestoreapi.com/products')
      .then(response => {
        setProducts(response.data);
      })
      .catch(error => {
        console.error(error);
      });
  }, []);

  return (
    <div>
      <h1>Products</h1>

      <div style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "20px"
      }}>

        {products.map(product => (
          <div key={product.id} style={{
            border: "1px solid #ccc",
            padding: "10px",
            width: "200px",
            textAlign: "center"
          }}>
            <h3>{product.title}</h3>
            <p>Price: ${product.price}</p>
            <img
              src={product.image}
              alt={product.title}
              width="100"
              height="100"
            />
          </div>
        ))}

      </div>
    </div>
  );
}

export default FakeStoreProducts;