import { useParams, useNavigate } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import API from "../api";
import "../App.css";
import { AuthContext } from "./AuthContext";
import Loader from "./Loader";
import { toast } from "react-toastify";

export default function BookingForm() {
  const [loading, setLoading] = useState(false);
  const { id } = useParams();
  const { token } = useContext(AuthContext);
  const navigate = useNavigate();

  const [room, setRoom] = useState(null);
  const [duration, setDuration] = useState(1);
  const [amount, setAmount] = useState(0);
  const [startDate, setStartDate] = useState(
    new Date().toISOString().split("T")[0],
  );
  const [endDate, setEndDate] = useState("");

  useEffect(() => {
    sessionStorage.removeItem("redirectAfterLogin");
  }, [token, id, navigate]);

  // Fetch room details
  useEffect(() => {
    const fetchRoomDetails = async () => {
      try {
        setLoading(true);
        const res = await API.get(`/rooms/${id}`);
        setRoom(res.data);
        setAmount(res.data.feePerMonth);
      } catch (error) {
        console.error("Error fetching room details:", error);
        toast.error("Failed to load room details. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchRoomDetails();
  }, [id]);

  // Compute end date safely
  useEffect(() => {
    if (!startDate) return; // if undefined or empty, skip

    const parsedDate = new Date(startDate);
    if (isNaN(parsedDate.getTime())) return; // invalid date → skip

    const end = new Date(parsedDate);
    end.setMonth(parsedDate.getMonth() + parseInt(duration));

    // Safe check before converting to ISO
    if (!isNaN(end.getTime())) {
      setEndDate(end.toISOString().split("T")[0]);
    }
  }, [startDate, duration]);

  // Update amount whenever duration or room changes
  useEffect(() => {
    if (room) setAmount(room.feePerMonth * duration);
  }, [room, duration]);

  const handleBook = async () => {
    if (!duration || duration <= 0) return toast.error("Select valid duration");
    if (!startDate || !endDate) return toast.error("Invalid start or end date");

    try {
      await API.post("/bookings/apply", {
        room: { id: room.id },
        amount,
        duration,
        startDate,
        endDate,
      });

      toast.success("Booking request sent! Waiting for admin approval.");
      navigate("/rooms");
    } catch (error) {
      console.error("Error submitting booking request:", error);
      toast.error("Failed to submit booking request.");
    }
  };

  return (
    <div className="bookingform-page">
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
          <Loader title={"Loading room details..."} />
        </div>
      ) : room ? (
        <div className="bookingform-container">
          <h2>Confirm Booking</h2>
          <div className="booking-details">
            <p style={{ textAlign: "center" }}>
              <img
                src={room.roomImage}
                alt="Room"
                width={250}
                style={{ borderRadius: "5px" }}
              />
            </p>
            <p>
              <strong>Room No:</strong> {room.roomNo}
            </p>
            <p>
              <strong>Capacity:</strong> {room.capacity}
            </p>
            <p>
              <strong>Occupied:</strong> {room.occupied}
            </p>
            <p>
              <strong>Fee per Month:</strong> ₹{room.feePerMonth}
            </p>
          </div>

          <div className="booking-form">
            <label>Start Date:</label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />

            <label>Booking Duration (months):</label>
            <select
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
            >
              <option value={1}>1 month</option>
              <option value={2}>2 months</option>
              <option value={3}>3 months</option>
              <option value={6}>6 months</option>
              <option value={12}>12 months</option>
            </select>

            {endDate && (
              <p>
                <strong>End Date:</strong> {endDate}
              </p>
            )}
            <p>
              <strong>Total Amount:</strong> ₹{amount}
            </p>

            <button className="apply-btn" onClick={handleBook}>
              Book Now
            </button>
          </div>
        </div>
      ) : (
        <p>Room details not available.</p>
      )}
    </div>
  );
}
