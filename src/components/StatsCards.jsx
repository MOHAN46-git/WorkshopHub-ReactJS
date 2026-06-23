import { FaUsers, FaChalkboardTeacher, FaCheckCircle } from "react-icons/fa";

function StatsCards({ participants }) {
return ( <div className="stats">

  <div className="card">
    <h3>{participants.length}</h3>
    <p>Total Registrations</p>
  </div>

  <div className="card">
    <h3>3</h3>
    <p>Available Workshops</p>
  </div>

  <div className="card">
    <h3>100%</h3>
    <p>Confirmation Rate</p>
  </div>

</div>

);
}

export default StatsCards;
