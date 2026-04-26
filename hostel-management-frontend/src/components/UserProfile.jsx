import { useEffect, useState } from "react";
import API from "../api";
import "../App.css";
import { ClipLoader } from "react-spinners";
import Loader from "./Loader";
import { toast } from "react-toastify";

const UserProfile = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const res = await API.get(`/users/profile`);
      setUser(res.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching user profile:", error);
      toast.error("Failed to load profile. Please try again later.");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  return (
    <div className="profile-container">
      {loading ? (
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
          }}
        >
          <Loader title={"Loading profile..."} />
        </div>
      ) : user ? (
        <div className="profile-card">
          <h2 className="profile-title">My Profile</h2>

          <div className="profile-section">
            <h3>Personal Information</h3>
            <p>
              <strong>Name:</strong> {user.name}
            </p>
            <p>
              <strong>Email:</strong> {user.email}
            </p>
            <p>
              <strong>Phone:</strong> {user.phone}
            </p>
          </div>
        </div>
      ) : (
        <p className="error">No user data available.</p>
      )}
    </div>
  );
};

export default UserProfile;
