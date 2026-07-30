import React, { useState } from "react";

const ProductDetail = () => {
 const images = [
  "https://cdn.pixabay.com/photo/2023/03/16/16/38/woods-7857082_1280.jpg",
  "https://cdn.pixabay.com/photo/2024/02/17/17/39/ai-generated-8579863_1280.jpg",
  "https://cdn.pixabay.com/photo/2022/09/21/03/34/forest-7469400_1280.jpg",
  "https://cdn.pixabay.com/photo/2024/11/20/06/04/winter-9210454_1280.jpg",
];

  const [mainImage, setMainImage] = useState(images[0]);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [frame, setFrame] = useState("Wooden");

  return (
    <div className="container py-5">
      <div className="row g-5">
 
        {/* Left Side Images */}
        <div className="col-lg-6">
          <img
            src={mainImage}
            alt="Painting"
            className="img-fluid rounded shadow"
            style={{
              width: "100%",
              height: "500px",
              objectFit: "cover",
            }}
          />

          <div className="d-flex mt-3 gap-2">
            {images.map((img, index) => (
              <img
                key={index}
                src={img}
                alt=""
                className={`img-thumbnail ${
                  selectedImage === index ? "border border-dark border-3" : ""
                }`}
                style={{
                  width: "90px",
                  height: "90px",
                  cursor: "pointer",
                  objectFit: "cover",
                }}
                onClick={() => {
                  setMainImage(img);
                  setSelectedImage(index);
                }}
              />
            ))}
          </div>
        </div>

        {/* Right Side Details */}
        <div className="col-lg-6">

          <h2 className="fw-bold">Landscape Painting</h2>

          <p className="text-muted">
            Artist : Emily Carter
          </p>

          <div className="mb-3">
            <span className="fs-2 fw-bold text-danger">₹4,999</span>

            <span className="text-decoration-line-through text-muted ms-3">
              ₹6,499
            </span>
          </div>

          {/* Rating */}
          <div className="mb-3">
            ⭐⭐⭐⭐⭐
            <span className="ms-2 text-muted">
              (145 Reviews)
            </span>
          </div>

          <p className="text-secondary">
            Bring elegance to your home with this beautiful handmade landscape
            painting. Printed on premium quality canvas with vibrant colors and
            long-lasting finish.
          </p>

          {/* Frame Selection */}
          <div className="mb-4">
            <h5>Select Frame</h5>

            <div className="btn-group">

              <input
                type="radio"
                className="btn-check"
                id="wood"
                checked={frame === "Wooden"}
                onChange={() => setFrame("Wooden")}
              />

              <label className="btn btn-outline-dark" htmlFor="wood">
                Wooden
              </label>

              <input
                type="radio"
                className="btn-check"
                id="black"
                checked={frame === "Black"}
                onChange={() => setFrame("Black")}
              />

              <label className="btn btn-outline-dark" htmlFor="black">
                Black
              </label>

              <input
                type="radio"
                className="btn-check"
                id="white"
                checked={frame === "White"}
                onChange={() => setFrame("White")}
              />

              <label className="btn btn-outline-dark" htmlFor="white">
                White
              </label>

            </div>
          </div>

          {/* Quantity */}
          <div className="mb-4">
            <label className="fw-bold mb-2">
              Quantity
            </label>

            <input
              type="number"
              className="form-control"
              value={quantity}
              min="1"
              style={{ width: "90px" }}
              onChange={(e) => setQuantity(e.target.value)}
            />
          </div>

          {/* Buttons */}
          <div className="d-flex gap-3 mb-4">

            <button className="btn btn-dark btn-lg">
              🛒 Add to Cart
            </button>

            <button className="btn btn-outline-danger btn-lg">
              ❤ Wishlist
            </button>

          </div>

          {/* Features */}
          <div className="border-top pt-4">

            <h4>Product Details</h4>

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