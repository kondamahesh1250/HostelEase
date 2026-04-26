import { useState, useContext, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "./AuthContext";
import API from "../api";
import "../App.css";
import Loader from "./Loader";
import { ClipLoader } from "react-spinners";
import { toast } from "react-toastify";

export default function Login() {
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useContext(AuthContext);
  const { token, role } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (token) {
      if (role === "ADMIN") {
        navigate("/admin", { replace: true });
      } else {
        navigate("/users", { replace: true });
      }
    }
  }, []);

  const handleLogin = async () => {
    if (!email || !password) return toast.error("Please fill all fields!");
    try {
      setLoading(true);
      const res = await API.post("/auth/login", { email, password });
      if (!res.data) return toast.error("Invalid credentials");
      login(res.data.token, res.data.role);

      // Get redirect path
      const redirectPath = sessionStorage.getItem("redirectAfterLogin");

      if (res.data.role === "USER") {
        if (redirectPath) {
          sessionStorage.removeItem("redirectAfterLogin");
          return navigate(redirectPath, { replace: true });
        } else {
          toast.success("Logged in successfully!");
          return navigate("/users", { replace: true });
        }
      } else if (res.data.role === "ADMIN") {
        toast.success("Logged in successfully!");
        return navigate("/admin", { replace: true });
      }
    } catch (err) {
      console.error("Login error:", err);
      toast.error("Login failed. Please check your credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2 className="login-title">Login</h2>
        <input
          className="login-input"
          placeholder="Email"
          type="email"
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          className="login-input"
          placeholder="Password"
          type="password"
          onChange={(e) => setPassword(e.target.value)}
        />
        <button
          className="login-button"
          onClick={handleLogin}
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
              <span>Logging in...</span>
            </>
          ) : (
            "Login"
          )}
        </button>
        <br />
        <p>
          New here? <Link to="/register">Create an account</Link>
        </p>
      </div>
    </div>
  );
}
