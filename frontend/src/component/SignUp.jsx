import { useState } from "react";
import axios from "axios";
import "./Signup.css";

export default function Signup() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: ""
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const validate = () => {
    if (form.name.length < 3)
      return "Name must be at least 3 characters";

    const emailRegex = /^\S+@\S+\.\S+$/;
    if (!emailRegex.test(form.email))
      return "Enter a valid email";

    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phoneRegex.test(form.phone))
      return "Enter a valid 10-digit Indian phone number";

    if (form.password.length < 6)
      return "Password must be at least 6 characters";

    return "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/auth/signup", form);
      setSuccess(res.data.message);
      setError("");
      setForm({ name: "", email: "", phone: "", password: "" });
    } catch (err) {
      setError(err.response?.data?.error || "Signup failed");
      setSuccess("");
    }
  };

  return (
    <div className="signup-container">
      <h2>User Signup</h2>

      {error && <p className="error">{error}</p>}
      {success && <p className="success">{success}</p>}

      <form onSubmit={handleSubmit} className="signup-form">
        <input
          type="text"
          placeholder="Full Name"
          value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })}
        />

        <input
          type="email"
          placeholder="Email Address"
          value={form.email}
          onChange={e => setForm({ ...form, email: e.target.value })}
        />

        <input
          type="text"
          placeholder="Phone Number"
          value={form.phone}
          onChange={e => setForm({ ...form, phone: e.target.value })}
        />

        <input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={e => setForm({ ...form, password: e.target.value })}
        />

        <button type="submit">Sign Up</button>
      </form>
    </div>
  );
}
