import axios from "axios";
import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { Link } from "react-router-dom";

function Products() {
  const [paintings, setPaintings] = useState([]);

  const loadPaintings = () => {
    axios
      .get("https://6a58a5fa68601fc330e90c4b.mockapi.io/products")
      .then((res) => {
        setPaintings(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  useEffect(() => {
    loadPaintings();
  }, []);

  const handleDelete = (id) => {
    Swal.fire({
      title: "Delete Painting?",
      text: "This painting will be removed permanently.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc3545",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, Delete",
    }).then((result) => {
      if (result.isConfirmed) {
        axios
          .delete(
            `https://6a58a5fa68601fc330e90c4b.mockapi.io/products/${id}`
          )
          .then(() => {
            Swal.fire({
              icon: "success",
              title: "Deleted!",
              text: "Painting deleted successfully.",
              timer: 1500,
              showConfirmButton: false,
            });

            loadPaintings();
          })
          .catch((err) => {
            console.log(err);

            Swal.fire({
              icon: "error",
              title: "Error!",
              text: "Unable to delete painting.",
            });
          });
      }
    });
  };

  return (
    <div className="container-fluid">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>🎨 Canvas Corner Paintings</h2>

        <Link to="/admin/add-product" className="btn btn-success">
          + Add Painting
        </Link>
      </div>

      <div className="table-responsive">
        <table className="table table-bordered table-hover shadow">

          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Painting Image</th>
              <th>Painting Name</th>
              <th>Category</th>
              <th>Artist</th>
              <th>Price</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
                        {paintings.length > 0 ? (
              paintings.map((painting, index) => (
                <tr key={painting.id || index}>

                  <td>{painting.id}</td>

                  <td>
                    <img
                      src={painting.imageUrl}
                      alt={painting.name}
                      style={{
                        width: "80px",
                        height: "80px",
                        objectFit: "cover",
                        borderRadius: "8px",
                      }}
                    />
                  </td>

                  <td>{painting.name}</td>

                  <td>{painting.category}</td>

                  <td>{painting.artist}</td>

                  <td>₹ {painting.price}</td>

                  <td>

                    <Link to={`/admin/add-product/${painting.id}`}>
                      <button className="btn btn-primary btn-sm me-2">
                        <i className="fa-solid fa-pen-to-square"></i>
                      </button>
                    </Link>

                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDelete(painting.id)}
                    >
                      <i className="fa-solid fa-trash"></i>
                    </button>

                  </td>

                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="text-center">
                  No Paintings Found
                </td>
              </tr>
            )}

          </tbody>

        </table>
      </div>
    </div>
  );
}

export default Products;