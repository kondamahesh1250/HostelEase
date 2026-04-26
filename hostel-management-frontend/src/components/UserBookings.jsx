import { useEffect, useState } from "react";
import API from "../api";
import "../App.css";
import { ClipLoader } from "react-spinners";
import { toast } from "react-toastify";

export default function UserBookings() {
  const [loading, setLoading] = useState(false);
  const [bookings, setBookings] = useState([]);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const res = await API.get("/bookings/my");
      setBookings(res.data);
    } catch (error) {
      console.error("Error fetching bookings:", error);
      toast.error("Failed to fetch bookings. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const payBooking = async (id) => {
    try {
      await API.put(`/bookings/pay/${id}`);
      toast.success("Payment successful!");
      fetchBookings();
    } catch (error) {
      console.error("Error processing payment:", error);
      toast.error("Payment failed. Please try again.");
    }
  };

  return (
    <div className="userbookings-page">
      <div className="userbookings-container">
        <h2 className="userbookings-title">My Bookings</h2>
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
          <p className="no-data">No bookings found</p>
        ) : (
          <table className="userbookings-table">
            <thead>
              <tr>
                <th>Room No</th>
                <th>Start Date</th>
                <th>End Date</th>
                <th>Status</th>
                <th>Payment Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr key={b.id}>
                  <td>{b.room.roomNo}</td>
                  <td>{b.startDate}</td>
                  <td>{b.endDate}</td>
                  <td>
                    <span
                      className={`status-badge ${
                        b.status === "approved"
                          ? "approved"
                          : b.status === "pending"
                            ? "pending"
                            : "rejected"
                      }`}
                    >
                      {b.status}
                    </span>
                  </td>
                  <td>
                    <span
                      className={`payment-badge ${
                        b.paymentStatus === "paid" ? "paid" : "unpaid"
                      }`}
                    >
                      {b.paymentStatus}
                    </span>
                  </td>
                  <td>
                    {b.status === "approved" && b.paymentStatus === "unpaid" ? (
                      <button
                        className="pay-btn"
                        onClick={() => payBooking(b.id)}
                      >
                        💳 Pay Now
                      </button>
                    ) : (
                      "-"
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
