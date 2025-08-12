import React, { useState } from "react";
import { loginUser } from "./api";

const Login = ({ onLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const { token } = await loginUser(email, password);
      localStorage.setItem("token", token);
      onLogin();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div style={styles.container}>
      <h2>Login</h2>
      <form onSubmit={handleLogin} style={styles.form}>
        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={styles.input}
        />
        <input
          type="password"
          placeholder="Enter password (numbers only)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={styles.input}
        />
        {error && <p style={{ color: "red" }}>{error}</p>}
        <button type="submit" style={styles.button}>Login</button>
      </form>
    </div>
  );
};

const styles = {
  container: { textAlign: "center", padding: "50px" },
  form: { display: "inline-block", textAlign: "left" },
  input: { display: "block", margin: "10px 0", padding: "8px", width: "250px" },
  button: { padding: "10px", background: "#4CAF50", color: "white", border: "none", cursor: "pointer", width: "100%" }
};

export default Login;

