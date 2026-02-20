import React, { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useNavigate,
} from "react-router-dom";
import HomePage from "./HomePage";
import LoginPage from "./LoginPage";
import "./App.css";

// Wrap the main application in the Router
function AppWrapper() {
  return (
    <Router>
      <App />
    </Router>
  );
}

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [username, setUsername] = useState(localStorage.getItem("username"));
  const navigate = useNavigate();

  const API = "/api";

  useEffect(() => {
    fetch(`${API}/products`)
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  // Fetch cart if a token exists
  useEffect(() => {
    if (token) {
      fetchCart(token);
    }
  }, [token]);

  const register = async (username, password) => {
    try {
      const res = await fetch(`${API}/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      if (res.ok) {
        alert("Registered successfully! Please login.");
        return true;
      } else {
        alert("Registration failed.");
        return false;
      }
    } catch (error) {
      console.error("Registration error:", error);
      alert("Registration failed.");
      return false;
    }
  };

  const login = async (username, password) => {
    try {
      const res = await fetch(`${API}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (data.token) {
        setToken(data.token);
        setUsername(username);
        localStorage.setItem("token", data.token);
        localStorage.setItem("username", username);
        alert("Login successful!");
        navigate("/");
      } else {
        alert("Login failed: " + (data.message || "Invalid credentials"));
      }
    } catch (error) {
      console.error("Login error:", error);
      alert("Login failed.");
    }
  };

  const logout = () => {
    setToken(null);
    setUsername(null);
    setCart([]);
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    alert("Logged out successfully!");
    navigate("/login");
  };

  const addToCart = async (product) => {
    if (!token) {
      alert("Please login to add items to the cart.");
      return;
    }
    await fetch(`${API}/cart`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: token,
      },
      body: JSON.stringify({ product }),
    });
    fetchCart(token);
  };

  const fetchCart = async (currentToken) => {
    const t = currentToken || token;
    if (!t) {
      return;
    }
    const res = await fetch(`${API}/cart`, {
      headers: { Authorization: t },
    });
    const data = await res.json();
    setCart(data);
  };

  const removeFromCart = async (id) => {
    await fetch(`${API}/cart/${id}`, {
      method: "DELETE",
      headers: { Authorization: token },
    });
    fetchCart(token);
  };

  return (
    <Routes>
      <Route
        path="/login"
        element={
          !token ? (
            <LoginPage handleLogin={login} handleRegister={register} />
          ) : (
            <Navigate to="/" />
          )
        }
      />
      <Route
        path="/"
        element={
          token ? (
            <HomePage
              username={username}
              products={products}
              cart={cart}
              addToCart={addToCart}
              removeFromCart={removeFromCart}
              handleLogout={logout}
            />
          ) : (
            <Navigate to="/login" />
          )
        }
      />
      <Route path="*" element={<Navigate to={token ? "/" : "/login"} />} />
    </Routes>
  );
}

export default AppWrapper;