import React from "react";
import { Link } from "react-router-dom";

function Cart({ cart, setCart }) {

  // Increase quantity
  const increaseQuantity = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: item.quantity + 1,
            }
          : item
      )
    );
  };

  // Decrease quantity
  const decreaseQuantity = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id && item.quantity > 1
          ? {
              ...item,
              quantity: item.quantity - 1,
            }
          : item
      )
    );
  };

  // Remove item
  const removeItem = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  // Total
  const total = cart.reduce(
    (sum, item) =>
      sum + Number(item.price) * item.quantity,
    0
  );

  return (
    <div className="container py-5">

      <h1 className="text-center mb-4">
        🛒 Your Cart
      </h1>

      {cart.length === 0 ? (

        <div className="text-center">

          <h4 className="text-muted">
            Your cart is empty
          </h4>

          <Link
            to="/gallery"
            className="btn btn-dark mt-3"
          >
            🎨 Browse Paintings
          </Link>

        </div>

      ) : (

        <>
          <div className="table-responsive">

            <table className="table table-bordered table-hover text-center">

              <thead className="table-dark">

                <tr>
                  <th>Painting</th>
                  <th>Artist</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th>Total</th>
                  <th>Action</th>
                </tr>

              </thead>

              <tbody>

                {cart.map((item) => (

                  <tr key={item.id}>

                    <td>
                      <img
                        src={item.imageUrl}
                        alt={item.name}
                        style={{
                          width: "70px",
                          height: "70px",
                          objectFit: "cover",
                          borderRadius: "8px",
                        }}
                      />

                      <div className="mt-2">
                        {item.name}
                      </div>
                    </td>

                    <td>
                      {item.artist}
                    </td>

                    <td>
                      ₹{item.price}
                    </td>

                    <td>

                      <button
                        className="btn btn-outline-dark btn-sm"
                        onClick={() =>
                          decreaseQuantity(item.id)
                        }
                      >
                        −
                      </button>

                      <span className="mx-3">
                        {item.quantity}
                      </span>

                      <button
                        className="btn btn-outline-dark btn-sm"
                        onClick={() =>
                          increaseQuantity(item.id)
                        }
                      >
                        +
                      </button>

                    </td>

                    <td>
                      ₹
                      {Number(item.price) *
                        item.quantity}
                    </td>

                    <td>

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() =>
                          removeItem(item.id)
                        }
                      >
                        🗑️ Remove
                      </button>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>


          {/* Total */}

          <div className="text-end mt-4">

            <h3>
              Total: ₹{total}
            </h3>

            <button className="btn btn-success btn-lg mt-2">
              Proceed to Checkout
            </button>

          </div>

        </>

      )}

    </div>
  );
}

export default Cart;