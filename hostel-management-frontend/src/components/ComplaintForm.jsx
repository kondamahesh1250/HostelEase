import { useState, useEffect, useContext } from "react";
import API from "../api";
import "../App.css";
import { ClipLoader } from "react-spinners";
import { toast } from "react-toastify";

export default function ComplaintForm() {
  const [loading, setLoading] = useState(false);
  const [description, setDescription] = useState("");
  const [complaints, setComplaints] = useState([]);

  const fetchComplaints = async () => {
    try {
      setLoading(true);
      const res = await API.get("/complaints/my");
      setComplaints(res.data);
    } catch (err) {
      console.error("Error fetching complaints:", err);
      toast.error("Failed to fetch complaints. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComplaints();
  }, []);

  const handleSubmit = async () => {
    if (!description.trim()) {
      toast.error("Please enter a complaint description!");
      return;
    }

    try {
      await API.post("/complaints", {
        description,
      });

      toast.success("Complaint submitted!");
      setDescription("");
      fetchComplaints();
    } catch (err) {
      console.error("Error submitting complaint:", err);
      toast.error("Failed to submit complaint.");
    }
  };

  return (
    <div className="complaint-container">
      <div className="complaint-card">
        <h2 className="complaint-title">Submit Complaint</h2>
        <textarea
          className="complaint-textarea"
          placeholder="Enter your complaint here..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <button className="complaint-btn" onClick={handleSubmit}>
          Submit
        </button>
      </div>

      {/* Complaints Table */}
      <div className="complaint-table-container">
        <h2 className="complaint-title">My Complaints</h2>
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
            <ClipLoader size={20} color="#38b14a" />
            <p>Loading complaints...</p>
          </div>
        ) : complaints.length === 0 ? (
          <p className="no-data">No complaints submitted.</p>
        ) : (
          <table className="complaint-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Description</th>
                <th>Status</th>
                <th>Submitted On</th>
              </tr>
            </thead>
            <tbody>
              {complaints.map((c) => (
                <tr key={c.id}>
                  <td>{c.id}</td>
                  <td>{c.description}</td>
                  <td>{c.status}</td>
                  <td>{c.dateSubmitted}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
