function BookingTable({ bookings, onEdit, onDelete }) {
  if (bookings.length === 0) {
    return <p>No rooms allotted yet.</p>;
  }

  return (
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Phone</th>
          <th>Room</th>
          <th>Nights</th>
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>
        {bookings.map((b) => (
          <tr key={b.id}>
            <td>{b.name}</td>
            <td>{b.email}</td>
            <td>{b.phone}</td>
            <td>{b.roomType}</td>
            <td>{b.nights}</td>
            <td>
              <button onClick={() => onEdit(b)}>Edit</button>
              <button onClick={() => onDelete(b.id)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default BookingTable;
