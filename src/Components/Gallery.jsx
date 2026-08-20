
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
export default function Gallery({ cart, setCart }) {
  const [paintings, setPaintings] = useState([]);


  // Backend API
  const API_URL = "http://localhost:5000/products";

  // Load paintings from MySQL backend
  const loadPaintings = () => {
    axios
      .get(API_URL)
      .then((res) => {
        setPaintings(res.data);
      })
      .catch((err) => {
        console.error("Error loading paintings:", err);
      });
  };

  useEffect(() => {
    loadPaintings();
  }, []);

  // Add painting to cart
  const addToCart = (item) => {

    const existingItem = cart.find(
      (p) => p.id === item.id
    );

    if (existingItem) {

      alert("Already Added to Cart");

      return;
    }

    setCart([
      ...cart,
      {
        ...item,
        quantity: 1,
      },
    ]);

    alert(item.name + " Added to Cart");
  };
  return (
    <div className="container py-5">

      <h1 className="text-center mb-3">
        🎨 Canvas Corner Gallery
      </h1>

      <p className="text-center text-muted mb-5">
        Premium Canvas Paintings Collection
      </p>

      {/* Cart Button */}
      <Link
        to="/cart"
        className="btn btn-dark"
      >
        🛒 Cart ({cart.length})
      </Link>

      {/* Paintings */}
      <div className="row">

        {paintings.length > 0 ? (

          paintings.map((item) => (

            <div
              className="col-lg-4 col-md-6 mb-4"
              key={item.id}
            >

              <div
                className="card shadow-lg border-0 h-100"
                style={{
                  borderRadius: "15px",
                }}
              >

                {/* Painting Image */}
                <Link to={`/product/${item.id}`}>
                  <img
                    src={item.imageUrl}
                    className="card-img-top"
                    alt={item.name}
                    style={{
                      height: "300px",
                      objectFit: "cover",
                      cursor: "pointer",
                    }}
                  />
                </Link>

                <div className="card-body text-center">

                  {/* Name */}
                  <h5>{item.name}</h5>

                  {/* Artist */}
                  <p className="text-secondary">
                    {item.artist}
                  </p>

                  {/* Category */}
                  <p className="text-muted">
                    {item.category}
                  </p>

                  {/* Price */}
                  <h4 className="text-success">
                    ₹{item.price}
                  </h4>

                  {/* Add Cart */}
                  <button
                    className="btn btn-warning w-100 mt-2"
                    onClick={() => addToCart(item)}
                  >
                    Add To Cart
                  </button>

                </div>

              </div>

            </div>

          ))

        ) : (

          <div className="text-center">

            <h4 className="text-muted">
              No Paintings Available
            </h4>

            <p>
              Please add paintings from the Admin Panel.
            </p>

          </div>

        )}

      </div>

    </div>
  );
}