import { useState, useEffect } from "react";
import API from "../api";
import "../App.css";
import { ClipLoader } from "react-spinners";
import { toast } from "react-toastify";

export default function AdminBookings() {
  const [loading, setLoading] = useState(false);
  const [bookings, setBookings] = useState([]);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const res = await API.get("/admin/bookings");
      setBookings(res.data);
    } catch (err) {
      console.error("Error fetching bookings:", err);
      toast.error("Failed to fetch bookings. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const approveBooking = async (id) => {
    try {
      await API.post(`/admin/bookings/approve/${id}`);
      fetchBookings();
    } catch (err) {
      console.error("Error approving booking:", err);
      toast.error("Failed to approve booking. Please try again.");
    }
  };

  return (
    <div className="adminbookings-container">
      <div className="adminbookings-card">
        <h2 className="adminbookings-title">Manage Bookings</h2>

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
            <p>Loading bookings...</p>
          </div>
        ) : bookings.length === 0 ? (
          <p className="no-data">No bookings available</p>
        ) : (
          <div className="table-responsive">
            <table className="booking-table">
              <thead>
                <tr>
                  <th>S.No</th>
                  <th>Student Name</th>
                  <th>Room No</th>
                  <th>Type</th>
                  <th>Floor</th>
                  <th>Fee</th>
                  <th>Status</th>
                  <th>Payment</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((b, index) => (
                  <tr key={b.id}>
                    <td>{index + 1}</td>
                    <td>{b.user?.name}</td>
                    <td>{b.room?.roomNo}</td>
                    <td>{b.room?.type}</td>
                    <td>{b.room?.floor}</td>
                    <td>₹{b.room?.feePerMonth}</td>
                    <td>
                      <span
                        className={
                          b.status === "approved"
                            ? "status-approved"
                            : "status-pending"
                        }
                      >
                        {b.status}
                      </span>
                    </td>
                    <td>
                      <span
                        className={
                          b.paymentStatus === "paid"
                            ? "status-paid"
                            : "status-unpaid"
                        }
                      >
                        {b.paymentStatus}
                      </span>
                    </td>
                    <td>
                      {b.status === "pending" && b.status ? (
                        <button
                          className="approve-btn"
                          onClick={() => approveBooking(b.id)}
                        >
                          Approve
                        </button>
                      ) : (
                        <p style={{ textAlign: "center" }}>-</p>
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
