import axios from "axios";
import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { Link, useNavigate, useParams } from "react-router-dom";

function AddProduct() {
  const navigate = useNavigate();
  const { id } = useParams();

  const API_URL = "https://6a58a5fa68601fc330e90c4b.mockapi.io/products";

  const [data, setData] = useState({
    id: "",
    name: "",
    category: "",
    artist: "",
    price: "",
    imageUrl: "",
    description: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setData({
      ...data,
      [e.target.id]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let obj = {};
    let isValid = true;

    if (data.name.trim() === "") {
      obj.name = "Painting name is required";
      isValid = false;
    }

    if (data.category.trim() === "") {
      obj.category = "Category is required";
      isValid = false;
    }

    if (data.artist.trim() === "") {
      obj.artist = "Artist name is required";
      isValid = false;
    }

    if (data.price.trim() === "") {
      obj.price = "Price is required";
      isValid = false;
    }

    if (data.imageUrl.trim() === "") {
      obj.imageUrl = "Image URL is required";
      isValid = false;
    }

    setErrors(obj);

    if (!isValid) return;

    if (id) {
      axios
        .put(`${API_URL}/${id}`, data)
        .then(() => {
          Swal.fire({
            icon: "success",
            title: "Painting Updated Successfully",
            timer: 1500,
            showConfirmButton: false,
          });

          navigate("/admin/products");
        })
        .catch((err) => {
          console.log(err);
        });
    } else {
      axios
        .post(API_URL, data)
        .then(() => {
          Swal.fire({
            icon: "success",
            title: "Painting Added Successfully",
            timer: 1500,
            showConfirmButton: false,
          });

          navigate("/admin/products");
        })
        .catch((err) => {
          console.log(err);
        });
    }
  };

  useEffect(() => {
    if (id) {
      axios
        .get(`${API_URL}/${id}`)
        .then((res) => {
          setData({
            name: res.data.name || "",
            category: res.data.category || "",
            artist: res.data.artist || "",
            price: res.data.price || "",
            imageUrl: res.data.imageUrl || "",
            description: res.data.description || "",
          });
        })
        .catch((err) => {
          console.log(err);
        });
    }
  }, [id]);

  return (
    <div className="container mt-4">
      <div className="card shadow-lg border-0">
        <div className="card-header bg-dark text-white">
          <h3 className="mb-0">
            {id ? "✏ Edit Painting" : "🎨 Add New Painting"}
          </h3>
        </div>

        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="row">

              <div className="col-md-6 mb-3">
                <label className="form-label">Painting Name</label>
                <input
                  type="text"
                  id="name"
                  className="form-control"
                  value={data.name}
                  onChange={handleChange}
                />
                <small className="text-danger">{errors.name}</small>
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Category</label>
                <input
                  type="text"
                  id="category"
                  className="form-control"
                  value={data.category}
                  onChange={handleChange}
                />
                <small className="text-danger">{errors.category}</small>
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Artist Name</label>
                <input
                  type="text"
                  id="artist"
                  className="form-control"
                  value={data.artist}
                  onChange={handleChange}
                />
                <small className="text-danger">{errors.artist}</small>
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Price</label>
                <input
                  type="number"
                  id="price"
                  className="form-control"
                  value={data.price}
                  onChange={handleChange}
                />
                <small className="text-danger">{errors.price}</small>
              </div>

              <div className="col-md-12 mb-3">
                <label className="form-label">Painting Image URL</label>
                <input
                  type="text"
                  id="imageUrl"
                  className="form-control"
                  value={data.imageUrl}
                  onChange={handleChange}
                  placeholder="https://example.com/image.jpg"
                />
                <small className="text-danger">{errors.imageUrl}</small>
              </div>

              <div className="col-md-12 mb-3">
                <label className="form-label">Description</label>
                <textarea
                  id="description"
                  className="form-control"
                  rows="4"
                  value={data.description}
                  onChange={handleChange}
                ></textarea>
              </div>

              {data.imageUrl && (
                <div className="col-md-12 text-center mb-4">
                  <img
                    src={data.imageUrl}
                    alt="Preview"
                    className="img-thumbnail"
                    style={{
                      width: "250px",
                      height: "250px",
                      objectFit: "cover",
                    }}
                  />
                </div>
              )}

            </div>

            <div className="text-center">
              <button type="submit" className="btn btn-success me-3">
                {id ? "Update Painting" : "Save Painting"}
              </button>

              <Link to="/admin/products" className="btn btn-secondary">
                Cancel
              </Link>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
}

export default AddProduct;
