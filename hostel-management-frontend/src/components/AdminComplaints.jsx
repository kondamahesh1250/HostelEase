import { useEffect, useState } from "react";
import API from "../api";
import "../App.css";
import { ClipLoader } from "react-spinners";
import { toast } from "react-toastify";

export default function AdminComplaints() {
  const [loading, setLoading] = useState(false);
  const [complaints, setComplaints] = useState([]);

  const fetchComplaints = async () => {
    try {
      setLoading(true);
      const res = await API.get("/admin/complaints");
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

  const resolveComplaint = async (id) => {
    try {
      await API.put(`/admin/complaints/resolve/${id}`);
      fetchComplaints();
    } catch (err) {
      console.error("Error resolving complaint:", err);
      toast.error("Failed to resolve complaint. Please try again.");
    }
  };

  return (
    <div className="admincomplaints-container">
      <div className="admincomplaints-card">
        <h2 className="admincomplaints-title">Manage Complaints</h2>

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
          <p className="no-data">No complaints available</p>
        ) : (
          <div className="table-responsive">
            <table className="complaint-table">
              <thead>
                <tr>
                  <th>S.No</th>
                  <th>Student Name</th>
                  <th>Description</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {complaints.map((c, index) => (
                  <tr key={c.id}>
                    <td>{index + 1}</td>
                    <td>{c.user?.name}</td>
                    <td>{c.description}</td>
                    <td>
                      <span
                        className={
                          c.status === "resolved"
                            ? "status-resolved"
                            : "status-pending"
                        }
                      >
                        {c.status}
                      </span>
                    </td>
                    <td>
                      {c.status === "pending" && (
                        <button
                          className="resolve-btn"
                          onClick={() => resolveComplaint(c.id)}
                        >
                          Resolve
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
