import axios from "axios";
import React, { useEffect, useState } from "react";

function AdminDashboard() {

  const [paintings, setPaintings] = useState([]);
  const [users, setUsers] = useState([]);

  useEffect(() => {

    axios
      .get("https://69e7289968208c1debe86908.mockapi.io/products")
      .then((res) => {
        setPaintings(res.data);
      });

    axios
      .get("https://69e7289968208c1debe86908.mockapi.io/users")
      .then((res) => {
        setUsers(res.data);
      });

  }, []);

  return (
    <div className="container-fluid">

      <h2 className="fw-bold mb-4">
        🎨 Canvas Corner Dashboard
      </h2>

      <div className="row">

        <div className="col-lg-4 mb-4">
          <div className="card shadow border-0 bg-primary text-white">
            <div className="card-body text-center">
              <h5>Total Paintings</h5>
              <h1>{paintings.length}</h1>
            </div>
          </div>
        </div>

        <div className="col-lg-4 mb-4">
          <div className="card shadow border-0 bg-success text-white">
            <div className="card-body text-center">
              <h5>Registered Users</h5>
              <h1>{users.length}</h1>
            </div>
          </div>
        </div>

        <div className="col-lg-4 mb-4">
          <div className="card shadow border-0 bg-warning">
            <div className="card-body text-center">
              <h5>Painting Categories</h5>
              <h1>6</h1>
            </div>
          </div>
        </div>

      </div>

      <div className="row">

        <div className="col-lg-8">

          <div className="card shadow border-0">

            <div className="card-header bg-dark text-white">
              Welcome to Canvas Corner
            </div>

            <div className="card-body">

              <h5>Painting Management</h5>

              <p>
                This admin panel allows you to manage your online painting
                gallery.
              </p>

              <ul>
                <li>🖼 Add New Paintings</li>
                <li>🎨 Edit Painting Details</li>
                <li>🗑 Delete Paintings</li>
                <li>👤 Manage Registered Users</li>
                <li>🖌 Showcase Beautiful Artwork</li>
              </ul>

            </div>

          </div>

        </div>

        <div className="col-lg-4">

          <div className="card shadow border-0">

            <div className="card-header bg-info text-white">
              Gallery Information
            </div>

            <div className="card-body">

              <p><strong>Gallery Name:</strong> Canvas Corner</p>

              <p><strong>Total Paintings:</strong> {paintings.length}</p>

              <p><strong>Total Users:</strong> {users.length}</p>


            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default AdminDashboard;