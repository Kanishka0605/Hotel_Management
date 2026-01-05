import { useEffect, useState } from "react";

function BookingForm({ onAdd, onUpdate, editBooking }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    roomType: "",
    nights: "",
  });

  useEffect(() => {
    if (editBooking) {
      setForm(editBooking);
    }
  }, [editBooking]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !form.name ||
      !form.email ||
      !form.phone ||
      !form.roomType ||
      !form.nights
    ) {
      alert("Please fill all fields");
      return;
    }

    if (editBooking) {
      onUpdate(form);
      alert("Booking updated successfully");
    } else {
      onAdd({ ...form, id: Date.now() });
      alert("Booking completed successfully");
    }

    setForm({
      name: "",
      email: "",
      phone: "",
      roomType: "",
      nights: "",
    });
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>{editBooking ? "Edit Booking" : "Customer Registration"}</h2>

      <input name="name" placeholder="Customer Name" value={form.name} onChange={handleChange} />
      <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
      <input name="phone" placeholder="Phone Number" value={form.phone} onChange={handleChange} />

      <select name="roomType" value={form.roomType} onChange={handleChange}>
        <option value="">Select Room Type</option>
        <option value="Single">Single</option>
        <option value="Double">Double</option>
        <option value="Deluxe">Deluxe</option>
      </select>

      <input name="nights" type="number" placeholder="Number of Nights" value={form.nights} onChange={handleChange} />

      <button type="submit">
        {editBooking ? "Update Booking" : "Book Room"}
      </button>
    </form>
  );
}

export default BookingForm;
