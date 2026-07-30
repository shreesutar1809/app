import axios from "axios";
import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { Link, useNavigate, useParams } from "react-router-dom";

function AddUser() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [data, setData] = useState({
    name: "",
    surname: "",
    email: "",
    mobile: "",
  });

  const [errors, setErrors] = useState({
    nameError: "",
    surnameError: "",
    emailError: "",
    mobileError: "",
  });

  const handleChange = (e) => {
    setData({
      ...data,
      [e.target.id]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let obj = {
      nameError: "",
      surnameError: "",
      emailError: "",
      mobileError: "",
    };

    let isValid = true;

    if (data.name.trim() === "") {
      obj.nameError = "Name is Required";
      isValid = false;
    } else if (data.name.trim().length < 2) {
      obj.nameError = "Minimum 2 Characters Required";
      isValid = false;
    }

    if (data.surname.trim() === "") {
      obj.surnameError = "Surname is Required";
      isValid = false;
    } else if (data.surname.trim().length < 3) {
      obj.surnameError = "Minimum 3 Characters Required";
      isValid = false;
    }

    if (data.email.trim() === "") {
      obj.emailError = "Email is Required";
      isValid = false;
    } else if (
      !/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(data.email)
    ) {
      obj.emailError = "Invalid Email";
      isValid = false;
    }

    if (data.mobile.trim() === "") {
      obj.mobileError = "Mobile is Required";
      isValid = false;
    } else if (!/^[6-9]\d{9}$/.test(data.mobile)) {
      obj.mobileError = "Invalid Indian Mobile Number";
      isValid = false;
    }

    setErrors(obj);

    if (isValid) {
      if (id) {
        axios
          .put(
            "https://69e7289968208c1debe86908.mockapi.io/users/" + id,
            data
          )
          .then(() => {
            Swal.fire({
              icon: "success",
              title: "User Updated Successfully",
              timer: 1500,
              showConfirmButton: false,
            });

            navigate("/admin/users");
          });
      } else {
        axios
          .post(
            "https://69e7289968208c1debe86908.mockapi.io/users",
            data
          )
          .then(() => {
            Swal.fire({
              icon: "success",
              title: "User Added Successfully",
              timer: 1500,
              showConfirmButton: false,
            });

            navigate("/admin/users");
          });
      }
    }
  };

  useEffect(() => {
    if (id) {
      axios
        .get("https://69e7289968208c1debe86908.mockapi.io/users/" + id)
        .then((res) => {
          setData({
            name: res.data.name,
            surname: res.data.surname,
            email: res.data.email,
            mobile: res.data.mobile,
          });
        });
    }
  }, [id]);

  return (
    <section
      className="py-5"
      style={{ backgroundColor: "#f4f7fc", minHeight: "100vh" }}
    >
      <div className="container">
        <div className="row justify-content-center">

          <div className="col-md-8 col-lg-7">

            <div
              className="card shadow-lg border-0"
              style={{ borderRadius: "20px" }}
            >
              <div className="card-body p-5">

                <h2 className="text-center mb-4">
                  {id ? "✏ Edit User" : "➕ Add New User"}
                </h2>

                <form onSubmit={handleSubmit}>

                  <div className="mb-3">
                    <label htmlFor="name" className="form-label">
                      Name <span className="text-danger">*</span>
                    </label>

                    <input
                      type="text"
                      id="name"
                      className="form-control"
                      value={data.name}
                      onChange={handleChange}
                    />

                    {errors.nameError && (
                      <small className="text-danger">
                        {errors.nameError}
                      </small>
                    )}
                  </div>

                  <div className="mb-3">
                    <label htmlFor="surname" className="form-label">
                      Surname <span className="text-danger">*</span>
                    </label>

                    <input
                      type="text"
                      id="surname"
                      className="form-control"
                      value={data.surname}
                      onChange={handleChange}
                    />

                    {errors.surnameError && (
                      <small className="text-danger">
                        {errors.surnameError}
                      </small>
                    )}
                  </div>
                                    <div className="mb-3">
                    <label htmlFor="email" className="form-label">
                      Email <span className="text-danger">*</span>
                    </label>

                    <input
                      type="email"
                      id="email"
                      className="form-control"
                      value={data.email}
                      onChange={handleChange}
                    />

                    {errors.emailError && (
                      <small className="text-danger">
                        {errors.emailError}
                      </small>
                    )}
                  </div>

                  <div className="mb-4">
                    <label htmlFor="mobile" className="form-label">
                      Mobile <span className="text-danger">*</span>
                    </label>

                    <input
                      type="text"
                      id="mobile"
                      className="form-control"
                      value={data.mobile}
                      onChange={handleChange}
                      maxLength={10}
                    />

                    {errors.mobileError && (
                      <small className="text-danger">
                        {errors.mobileError}
                      </small>
                    )}
                  </div>

                  <div className="d-grid gap-2">

                    <button
                      type="submit"
                      className="btn btn-primary btn-lg"
                    >
                      {id ? "Update User" : "Add User"}
                    </button>

                    <Link
                      to="/admin/users"
                      className="btn btn-secondary btn-lg"
                    >
                      Cancel
                    </Link>

                  </div>

                </form>

              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

export default AddUser;
