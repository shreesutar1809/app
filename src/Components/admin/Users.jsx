import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Users() {
  const [newData, setNewData] = useState([]);

  const loadData = () => {
    axios
      .get("https://69e7289968208c1debe86908.mockapi.io/users")
      .then((res) => {
        setNewData(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      axios
        .delete("https://69e7289968208c1debe86908.mockapi.io/users/" + id)
        .then(() => {
          loadData();
        })
        .catch((err) => {
          console.log(err);
        });
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">👥 Users List</h2>

      <table className="table table-bordered table-striped table-hover shadow">
        <thead className="table-dark">
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Surname</th>
            <th>Email</th>
            <th>Mobile</th>
            <th width="150">Actions</th>
          </tr>
        </thead>

        <tbody>
          {newData.length > 0 ? (
            newData.map((eachData, i) => (
              <tr key={eachData.id}>
                <td>{i + 1}</td>
                <td>{eachData.name}</td>
                <td>{eachData.surname}</td>
                <td>{eachData.email}</td>
                <td>{eachData.mobile}</td>

                <td>
                  <Link to={"/admin/add-user/" + eachData.id}>
                    <button className="btn btn-primary btn-sm me-2">
                      ✏ Edit
                    </button>
                  </Link>

                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleDelete(eachData.id)}
                  >
                    🗑 Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" className="text-center">
                No users found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Users;
