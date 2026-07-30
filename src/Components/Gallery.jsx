
import React, { useState } from "react";

const paintings = [
  {
    id: 1,
    name: "The Starry Night",
    artist: "Vincent van Gogh",
    price: "₹8,999",
    image:
      "http://images.unsplash.com/photo-1775335463671-92bd37ca0ffc?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 2,
    name: "Abstract Dreams",
    artist: "Modern Art",
    price: "₹2,499",
    image:
      "https://i.etsystatic.com/7424399/r/il/dd5cbc/1226944080/il_fullxfull.1226944080_2m3s.jpg"
  },
  {
    id: 3,
    name: "Golden Forest",
    artist: "Nature Collection",
    price: "₹4,999",
    image:
      "https://media.istockphoto.com/id/1215382700/photo/oil-landscape-painting.jpg?s=2048x2048&w=is&k=20&c=bpsA0RnOJ36kIzHnb37gKYpDVnvqz0gIImVi_ZXHmPI="
  },
  {
    id: 4,
    name: "Blue Ocean",
    artist: "Canvas Art",
    price: "₹1,999",
    image:
      "https://images.unsplash.com/photo-1695844918741-eff9584e01cc?q=80&w=1229&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 5,
    name: "Flower Garden",
    artist: "Classic Art",
    price: "₹3,499",
    image:
      "https://media.istockphoto.com/id/1206819070/photo/floral-background-vintage-flowers.jpg?s=2048x2048&w=is&k=20&c=CK6zmR_g5l9Z8tBMnqjifJCxxDSzPCSCQFvK8EQ5w2o="
  },
  {
    id: 6,
    name: "Vintage Portrait",
    artist: "Royal Collection",
    price: "₹6,999",
    image:
      "https://images.unsplash.com/photo-1582562124760-06459ed90888?q=80&w=758&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
];

export default function Gallery() {
  const [cart, setCart] = useState([]);

  const addToCart = (item) => {
    if (!cart.find((p) => p.id === item.id)) {
      setCart([...cart, item]);
      alert(item.name + " Added to Cart");
    } else {
      alert("Already Added");
    }
  };

  return (
    <div className="container py-5">
      <h1 className="text-center fw-bold mb-2">Canvas Corner Gallery</h1>

      <p className="text-center text-muted mb-5">
        Premium Canvas Paintings Collection
      </p>

      <div className="text-end mb-3">
        <button className="btn btn-dark">
          🛒 Cart ({cart.length})
        </button>
      </div>

      <div className="row">
        {paintings.map((item) => (
          <div className="col-lg-4 col-md-6 mb-4" key={item.id}>
            <div
              className="card shadow-lg border-0 h-100"
              style={{ borderRadius: "15px" }}
            >
              <img
                src={item.image}
                className="card-img-top"
                alt={item.name}
                style={{
                  height: "300px",
                  objectFit: "cover",
                }}
              />

              <div className="card-body text-center">
                <h5>{item.name}</h5>

                <p className="text-secondary">
                  {item.artist}
                </p>

                <h4 className="text-success">
                  {item.price}
                </h4>

                <button
                  className="btn btn-warning w-100 mt-2"
                  onClick={() => addToCart(item)}
                >
                  Add To Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {cart.length > 0 && (
        <div className="mt-5">
          <h2 className="text-center mb-4">🛒 Your Cart</h2>

          <div className="table-responsive">
            <table className="table table-bordered table-hover text-center">
              <thead className="table-dark">
                <tr>
                  <th>Painting</th>
                  <th>Artist</th>
                  <th>Price</th>
                </tr>
              </thead>

              <tbody>
                {cart.map((item) => (
                  <tr key={item.id}>
                    <td>{item.name}</td>
                    <td>{item.artist}</td>
                    <td>{item.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="text-center">
              <button className="btn btn-success btn-lg">
                Proceed to Checkout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}