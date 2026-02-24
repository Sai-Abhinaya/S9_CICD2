import React, { useState } from "react";
import "./Auth.css";

const Registration = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [email, setEmail] = useState("");

  const isUsernameValid = username.length >= 8;
  const isPasswordMatch = password && password === confirm;

  const isFormValid =
    isUsernameValid &&
    isPasswordMatch &&
    email.length > 5;

  const btnSubmitClick = () => {
    alert("Registration Successful 🚀");
  };

  const btnResetClick = () => {
    setUsername("");
    setPassword("");
    setConfirm("");
    setEmail("");
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Registration</h2>

        <input
          type="text"
          placeholder="Enter username (min 8 chars)"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <small className={isUsernameValid ? "valid" : "invalid"}>
          {username && (isUsernameValid ? "Valid username" : "Minimum 8 characters required")}
        </small>

        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <input
          type="password"
          placeholder="Confirm password"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
        />

        <small className={isPasswordMatch ? "valid" : "invalid"}>
          {confirm && (isPasswordMatch ? "Passwords match" : "Passwords do not match")}
        </small>

        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <div className="btn-group">
          <button disabled={!isFormValid} onClick={btnSubmitClick}>
            Submit
          </button>
          <button className="secondary" onClick={btnResetClick}>
            Reset
          </button>
        </div>
      </div>
    </div>
  );
};

export default Registration;
