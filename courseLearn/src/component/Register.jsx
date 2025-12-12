import React from "react";
import "./Form.css";

export default function Register({ switchToLogin }) {
  const [form, setForm] = React.useState({
    username: "",
    email: "",
    password: "",
    role: "student",
  });
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Register clicked!\n" + JSON.stringify(form));
  };
  return (
    <div className="form-container">
      <h2>Register</h2>
      <input
        type="text"
        name="name"
        placeholder="Full Name"
        onChange={handleChange}
      />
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
      <select name="role" onChange={handleChange}>
        <option value="student">Student</option>
        <option value="teacher">Teacher</option>
      </select>
      <button onClick={handleSubmit}>Register</button>

      <div className="switch-text">
        Already have an account?
        <span onClick={switchToLogin}> Login</span>
      </div>
    </div>
  );
}
