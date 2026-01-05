import { useEffect, useState } from "react";
import BookingForm from "./components/BookingForm";
import BookingTable from "./components/BookingTable";

function App() {
  const [bookings, setBookings] = useState([]);
  const [editBooking, setEditBooking] = useState(null);

  // Load data on refresh
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("bookings"));
    if (stored) setBookings(stored);
  }, []);

  // Save data whenever bookings change
  useEffect(() => {
    localStorage.setItem("bookings", JSON.stringify(bookings));
  }, [bookings]);

  const addBooking = (booking) => {
    setBookings([...bookings, booking]);
  };

  const updateBooking = (updated) => {
    setBookings(
      bookings.map((b) => (b.id === updated.id ? updated : b))
    );
    setEditBooking(null);
  };

  const deleteBooking = (id) => {
    setBookings(bookings.filter((b) => b.id !== id));
  };

  return (
    <div className="container">
      <h1>Hotel Room Booking System</h1>

      <BookingForm
        onAdd={addBooking}
        onUpdate={updateBooking}
        editBooking={editBooking}
      />

      <h2>Allotted Rooms</h2>

      <BookingTable
        bookings={bookings}
        onEdit={setEditBooking}
        onDelete={deleteBooking}
      />
    </div>
  );
}

export default App;
