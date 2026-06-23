function ParticipantList({ participants }) {
  return (
    <div className="table-container">
      <h2>Registered Participants</h2>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Workshop</th>
          </tr>
        </thead>

        <tbody>
          {participants.map((user, index) => (
            <tr key={index}>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.phone}</td>
              <td>{user.workshop}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ParticipantList;