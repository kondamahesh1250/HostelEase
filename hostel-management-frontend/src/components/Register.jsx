import { useState, useContext, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "./AuthContext";
import API from "../api";
import "../App.css";
import { ClipLoader } from "react-spinners";
import { toast } from "react-toastify";

export default function Register() {
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const { token, role } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (token) {
      if (role === "ADMIN") {
        navigate("/admin", { replace: true });
      } else {
        navigate("/user", { replace: true });
      }
    }
  }, [token, role, navigate]);

  const handleRegister = async () => {
    if (!name || !email || !phone || !password) {
      return toast.error("Please fill all fields!");
    }

    try {
      setLoading(true);
      await API.post("/auth/register", { name, email, phone, password });
      toast.success("Registered successfully!");
      navigate("/login");
    } catch (error) {
      console.error("Registration error:", error);
      toast.error("Registration failed! Please try again.");
    }finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-container">
      <div className="register-card">
        <h2 className="register-title">Register</h2>
        <input
          className="register-input"
          placeholder="Name"
          onChange={(e) => setName(e.target.value)}
        />
        <input
          className="register-input"
          placeholder="Email"
          type="email"
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          className="register-input"
          placeholder="Phone"
          type="number"
          onChange={(e) => setPhone(e.target.value)}
        />
        <input
          className="register-input"
          placeholder="Password"
          type="password"
          onChange={(e) => setPassword(e.target.value)}
        />
        {/* <button className="register-button" onClick={handleRegister}>
          Register
        </button> */}
        <button
          className="register-button"
          onClick={handleRegister}
          disabled={loading}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
          }}
        >
          {loading ? (
            <>
              <ClipLoader size={20} color="#fff" />
              <span>Registering...</span>
            </>
          ) : (
            "Register"
          )}
        </button>
        <br />
        <p className="existing-user">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}
