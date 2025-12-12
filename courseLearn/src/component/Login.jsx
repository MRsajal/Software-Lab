import React, { useState } from "react";
import "./Form.css";

export default function Login({ switchToRegister }) {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Login clicked!\n" + JSON.stringify(form));
  };
  return (
    <div className="form-container">
      <h2>Login</h2>
      <input
        type="email"
        name="email"
        placeholder="Email"
        onChange={handleChange}
      />
      <input
        type="password"
        name="password"
        placeholder="Password"
        onChange={handleChange}
      />

      <button onClick={handleSubmit}>Login</button>

      <div className="switch-text">
        Don't have an account?
        <span onClick={switchToRegister}>Register</span>
      </div>
    </div>
  );
}
