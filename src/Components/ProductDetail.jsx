import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

const ProductDetail = ({ cart, setCart }) => {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [frame, setFrame] = useState("Wooden");
  const [loading, setLoading] = useState(true);

  // Backend API
  const API_URL = "http://localhost:5000/products";

  // =========================
  // GET PRODUCT
  // =========================

  useEffect(() => {
    axios
      .get(`${API_URL}/${id}`)
      .then((res) => {
        setProduct(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error loading product:", err);
        setLoading(false);
      });
  }, [id]);

  // =========================
  // LOADING
  // =========================

  if (loading) {
    return (
      <div className="container text-center py-5">
        <h3>Loading Painting...</h3>
      </div>
    );
  }

  // =========================
  // NOT FOUND
  // =========================

  if (!product) {
    return (
      <div className="container text-center py-5">
        <h3>Painting Not Found</h3>
      </div>
    );
  }

  // =========================
  // ADD TO CART
  // =========================

  const handleAddToCart = () => {
    const existingItem = cart.find(
      (item) => item.id === product.id
    );

    if (existingItem) {
      alert("Already Added to Cart");
      return;
    }

    setCart([
      ...cart,
      {
        ...product,
        quantity: Number(quantity),
        frame: frame,
      },
    ]);

    alert(product.name + " Added to Cart");
  };

  return (
    <div className="container py-5">

      <div className="row">

        {/* =========================
            LEFT SIDE IMAGE
        ========================== */}

        <div className="col-lg-6">

          <img
            src={product.imageUrl}
            alt={product.name}
            className="img-fluid rounded shadow"
            style={{
              width: "100%",
              height: "500px",
              objectFit: "cover",
            }}
          />

          {/* Small Image */}

          <div className="d-flex mt-3 gap-2">

            <img
              src={product.imageUrl}
              alt={product.name}
              className="img-thumbnail border border-dark border-3"
              style={{
                width: "90px",
                height: "90px",
                objectFit: "cover",
              }}
            />

          </div>

        </div>


        {/* =========================
            RIGHT SIDE DETAILS
        ========================== */}

        <div className="col-lg-6">

          {/* Name */}

          <h2 className="fw-bold">
            {product.name}
          </h2>


          {/* Artist */}

          <p className="text-muted">
            Artist : {product.artist}
          </p>


          {/* Category */}

          <p className="text-secondary">
            Category : {product.category}
          </p>


          {/* Price */}

          <div className="mb-3">

            <span className="fs-2 fw-bold text-danger">
              ₹{product.price}
            </span>

          </div>


          {/* Rating */}

          <div className="mb-3">

            ⭐⭐⭐⭐⭐

            <span className="ms-2 text-muted">
              (145 Reviews)
            </span>

          </div>


          {/* Description */}

          <p className="text-secondary">
            {product.description}
          </p>


          {/* =========================
              FRAME SELECTION
          ========================== */}

          <div className="mb-4">

            <h5>Select Frame</h5>

            <div className="btn-group">

              {/* Wooden */}

              <input
                type="radio"
                className="btn-check"
                id="wood"
                checked={frame === "Wooden"}
                onChange={() => setFrame("Wooden")}
              />

              <label
                className="btn btn-outline-dark"
                htmlFor="wood"
              >
                Wooden
              </label>


              {/* Black */}

              <input
                type="radio"
                className="btn-check"
                id="black"
                checked={frame === "Black"}
                onChange={() => setFrame("Black")}
              />

              <label
                className="btn btn-outline-dark"
                htmlFor="black"
              >
                Black
              </label>


              {/* White */}

              <input
                type="radio"
                className="btn-check"
                id="white"
                checked={frame === "White"}
                onChange={() => setFrame("White")}
              />

              <label
                className="btn btn-outline-dark"
                htmlFor="white"
              >
                White
              </label>

            </div>

          </div>


          {/* =========================
              QUANTITY
          ========================== */}

          <div className="mb-4">

            <label className="fw-bold mb-2">
              Quantity
            </label>

            <input
              type="number"
              className="form-control"
              value={quantity}
              min="1"
              style={{
                width: "90px",
              }}
              onChange={(e) =>
                setQuantity(e.target.value)
              }
            />

          </div>


          {/* =========================
              BUTTONS
          ========================== */}

          <div className="d-flex gap-3 mb-4">

            <button
              className="btn btn-dark btn-lg"
              onClick={handleAddToCart}
            >
              🛒 Add to Cart
            </button>


            <button className="btn btn-outline-danger btn-lg">
              ❤ Wishlist
            </button>

          </div>


          {/* =========================
              PRODUCT FEATURES
          ========================== */}

          <div className="border-top pt-4">

            <h4>
              Product Details
            </h4>

            <ul className="list-group list-group-flush">

              <li className="list-group-item">
                Premium Quality Canvas
              </li>

              <li className="list-group-item">
                Handcrafted Wooden Frame
              </li>

              <li className="list-group-item">
                Fade Resistant Colors
              </li>

              <li className="list-group-item">
                Ready to Hang
              </li>

              <li className="list-group-item">
                Free Home Delivery
              </li>

            </ul>

          </div>

        </div>

      </div>

    </div>
  );
};

export default ProductDetail; 