import "./App.css";
import { useState } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

function Welcome() {
  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f7f8f9",
      }}
    >
      <div
        style={{
          width: "375px",
          height: "812px",
          background: "#fff",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: "30px",
          boxSizing: "border-box",
        }}
      >
        <h2
  style={{
    margin: 0,
    fontSize: "28px",
    fontWeight: "700",
  }}
>
  Welcome to PopX
</h2>

        <p
          style={{
            color: "#777",
            marginTop: "12px",
            lineHeight: "24px",
            fontSize: "18px"
          }}
        >
          Welcome to PopX.
<br />
Create an account to continue.
        </p>

        <Link to="/signup">
  <button
    style={{
      width: "100%",
      padding: "12px",
      marginTop: "20px",
      background: "#6C25FF",
      color: "#fff",
      border: "none",
      borderRadius: "6px",
      cursor: "pointer",
    }}
  >
    Create Account
  </button>
</Link>

        <Link to="/login">
  <button
    style={{
      width: "100%",
      padding: "12px",
      marginTop: "10px",
      background: "#E5D6FF",
      color: "#000",
      border: "none",
      borderRadius: "6px",
      cursor: "pointer",
    }}
  >
    Already Registered? Login
  </button>
</Link>
      </div>
    </div>
  );
}
function Login() {
  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f7f8f9",
      }}
    >
      <div
        style={{
          width: "375px",
          height: "812px",
          background: "#fff",
          padding: "30px",
          boxSizing: "border-box",
        }}
      >
       <h1
  style={{
    fontSize: "28px",
    fontWeight: "700",
    lineHeight: "36px",
    marginBottom: "18px",
  }}
>
  Signin to your PopX
  <br />
  account
</h1>

        <p
  style={{
    color: "#777",
    fontSize: "18px",
    lineHeight: "28px",
    marginBottom: "25px",
  }}
>
  Sign in to continue to your account.
</p>

        <input
  type="email"
  placeholder="Enter email address"
  style={{
    width: "100%",
    padding: "14px",
    marginBottom: "18px",
    border: "1px solid #CBCBCB",
    borderRadius: "8px",
    fontSize: "15px",
    boxSizing: "border-box",
  }}
/>

        <input
  type="password"
  placeholder="Enter password"
  style={{
    width: "100%",
    padding: "14px",
    marginBottom: "24px",
    border: "1px solid #CBCBCB",
    borderRadius: "8px",
    fontSize: "15px",
    boxSizing: "border-box",
  }}
/>

        <Link to="/account">
 <button
  style={{
    width: "100%",
    padding: "14px",
    background: "#6C25FF",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
  }}
>
  Login
</button>
</Link>
      
        
      </div>
    </div>
  );
}

function Signup() {
  const [name, setName] = useState("");
const [email, setEmail] = useState("");
  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f7f8f9",
      }}
    >
      <div
        style={{
          width: "375px",
          height: "812px",
          background: "#fff",
          padding: "30px",
          boxSizing: "border-box",
        }}
      >
        <h1
  style={{
    fontSize: "32px",
    lineHeight: "40px",
    marginBottom: "30px",
    marginTop: "10px",
  }}
>
  Create your PopX account
</h1>

        <input
  type="text"
  placeholder="Full Name"
  value={name}
  onChange={(e) => setName(e.target.value)}
  style={{ width: "100%", padding: "12px", margin: "10px 0" }}
/>

        <input
          type="text"
          placeholder="Phone Number"
          style={{ width: "100%", padding: "12px", margin: "10px 0" }}
        />

        <input
  type="email"
  placeholder="Email Address"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  style={{ width: "100%", padding: "12px", margin: "10px 0" }}
/>

        <input
          type="password"
          placeholder="Password"
          style={{ width: "100%", padding: "12px", margin: "10px 0" }}
        />

        <input
          type="text"
          placeholder="Company Name"
          style={{ width: "100%", padding: "12px", margin: "10px 0" }}
        />

        <p>Are you an Agency?</p>

        <label>
          <input type="radio" name="agency" /> Yes
        </label>

        <label style={{ marginLeft: "20px" }}>
          <input type="radio" name="agency" /> No
        </label>

        <button
  onClick={() => {
    localStorage.setItem("name", name);
    localStorage.setItem("email", email);
    window.location.href = "/account";
  }}
  style={{
    width: "100%",
    padding: "12px",
    marginTop: "30px",
    background: "#6C25FF",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  }}
>
  Create Account
</button>
      </div>
    </div>
  );
}
function Account() {
  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f7f8f9",
      }}
    >
      <div
        style={{
          width: "375px",
          height: "812px",
          background: "#fff",
          padding: "30px",
          boxSizing: "border-box",
        }}
      >
        <h2>Account Settings</h2>

        <div style={{ marginTop: "30px" }}>
          <img
            src="https://i.pravatar.cc/100"
            alt="profile"
            style={{ borderRadius: "50%" }}
          />

          <h3>{localStorage.getItem("name")}</h3>

          <p>{localStorage.getItem("email")}</p>

          <p style={{ color: "#666", marginTop: "20px" }}>
  This is your profile page.
  <br />
  Your account details are displayed above.
</p>
        </div>
      </div>
    </div>
  );
}
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Welcome />} />
          <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
             <Route path="/account" element={<Account />} />
</Routes>
    </BrowserRouter>
  );
}