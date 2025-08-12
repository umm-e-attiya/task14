import React, { useEffect, useState } from "react";
import axios from "axios";

const Dashboard = ({ onLogout }) => {
  const [user, setUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      const decoded = JSON.parse(atob(token));
      setUser(decoded);
    }

    // ✅ Public API for sample data
    axios.get("https://dummyjson.com/users")
      .then(res => {
        setUsers(res.data.users); // API ka "users" array
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Welcome, {user?.name} 👋</h1>
      <p>Email: {user?.email}</p>
      <button onClick={onLogout} style={{ marginBottom: "20px" }}>Logout</button>

      <h2>User Data</h2>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <div style={{ overflowX: "auto" }}>
          <table border="1" cellPadding="8" style={{ borderCollapse: "collapse", minWidth: "600px" }}>
            <thead style={{ background: "#f2f2f2" }}>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>City</th>
                <th>Company</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id}>
                  <td>{u.firstName} {u.lastName}</td>
                  <td>{u.email}</td>
                  <td>{u.address.city}</td>
                  <td>{u.company.name}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
