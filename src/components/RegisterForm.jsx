import React, { useState } from "react";

// Fake API call
function fakeRegisterApi(data) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (data.email === "error@test.com") {
        reject(new Error("Server error. Try another email."));
      } else {
        resolve({ message: "Registered successfully" });
      }
    }, 1500);
  });
}

// Simple email validation
function validateEmail(email) {
  const re = /\S+@\S+\.\S+/;
  return re.test(email);
}

// Password strength check
function getPasswordStrength(password) {
  if (password.length >= 8) return "strong";
  if (password.length >= 5) return "medium";
  if (password.length > 0) return "weak";
  return "";
}

function RegisterForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  const passwordStrength = getPasswordStrength(password);

  function validateFields() {
    const newErrors = {};
    if (!validateEmail(email)) newErrors.email = "Invalid email format";
    if (password.length < 6) newErrors.password = "Password must be at least 6 characters";
    if (password !== confirmPassword) newErrors.confirmPassword = "Passwords do not match";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage(null);

    if (!validateFields()) return;

    setLoading(true);
    try {
      const result = await fakeRegisterApi({ email, password });
      setMessage(result.message);
      setEmail("");
      setPassword("");
      setConfirmPassword("");
      setErrors({});
    } catch (err) {
      setMessage(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Register</h2>

      <div>
        <label>Email</label>
        <br />
        <input type="email" value={email} onChange={e => setEmail(e.target.value)} />
        {errors.email && <div style={{ color: "red" }}>{errors.email}</div>}
      </div>

      <div>
        <label>Password</label>
        <br />
        <input type="password" value={password} onChange={e => setPassword(e.target.value)} />
        {passwordStrength && <div>Password strength: {passwordStrength}</div>}
        {errors.password && <div style={{ color: "red" }}>{errors.password}</div>}
      </div>

      <div>
        <label>Confirm Password</label>
        <br />
        <input type="password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} />
        {errors.confirmPassword && <div style={{ color: "red" }}>{errors.confirmPassword}</div>}
      </div>

      <button type="submit" disabled={loading}>
        {loading ? "Submitting..." : "Register"}
      </button>

      {message && <div style={{ marginTop: "8px" }}>{message}</div>}
    </form>
  );
}

export default RegisterForm;
