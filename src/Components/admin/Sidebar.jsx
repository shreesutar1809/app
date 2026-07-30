import React from "react";
import { NavLink, Navigate, Outlet, useNavigate } from "react-router-dom";

function Sidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/login");
  };

  if (!localStorage.getItem("isLoggedIn")) {
    return <Navigate to="/login" />;
}

  return (
    <div className="container-fluid p-0">
      <div className="row g-0">

        {/* Sidebar */}
        <div
          className="col-md-3 col-lg-2 bg-dark text-white vh-100"
          style={{
            position: "fixed",
            left: 0,
            top: 0,
            overflowY: "auto",
          }}
        >
          <div className="p-4">

            <h2 className="text-center fw-bold mb-1">
              🎨 Canvas Corner
            </h2>

            <p className="text-center text-secondary mb-4">
              Admin Panel
            </p>

            <hr className="text-secondary" />

            <ul className="nav flex-column">

              <li className="nav-item mb-2">
                <NavLink
                  to="/admin"
                  end
                  className={({ isActive }) =>
                    `nav-link ${
                      isActive
                        ? "bg-primary text-white rounded"
                        : "text-white"
                    }`
                  }
                >
                  📊 Dashboard
                </NavLink>
              </li>

              <li className="nav-item mb-2">
                <NavLink
                  to="/admin/add-product"
                  className={({ isActive }) =>
                    `nav-link ${
                      isActive
                        ? "bg-primary text-white rounded"
                        : "text-white"
                    }`
                  }
                >
                  ➕ Add Product
                </NavLink>
              </li>

              <li className="nav-item mb-2">
                <NavLink
                  to="/admin/products"
                  className={({ isActive }) =>
                    `nav-link ${
                      isActive
                        ? "bg-primary text-white rounded"
                        : "text-white"
                    }`
                  }
                >
                  📦 Products
                </NavLink>
              </li>

              <hr className="text-secondary" />

              <li className="nav-item mb-2">
                <NavLink
                  to="/admin/add-user"
                  className={({ isActive }) =>
                    `nav-link ${
                      isActive
                        ? "bg-primary text-white rounded"
                        : "text-white"
                    }`
                  }
                >
                  👤 Add User
                </NavLink>
              </li>

              <li className="nav-item mb-2">
                <NavLink
                  to="/admin/users"
                  className={({ isActive }) =>
                    `nav-link ${
                      isActive
                        ? "bg-primary text-white rounded"
                        : "text-white"
                    }`
                  }
                >
                  👥 Users
                </NavLink>
              </li>

            </ul>

            <div className="mt-5">
              <button
                onClick={handleLogout}
                className="btn btn-danger w-100"
              >
                Logout
              </button>
            </div>

          </div>
        </div>

        {/* Main Content */}
        <div
          className="col-md-9 col-lg-10"
          style={{
            marginLeft: "16.666%",
            padding: "30px",
            background: "#f5f6fa",
            minHeight: "100vh",
          }}
        >
          <Outlet />
        </div>

      </div>
    </div>
  );
}

export default Sidebar;