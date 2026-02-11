import { Container, Row, Col, Card, Navbar, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";
import dashboardBg from "../assets/hospitel-bg.jpg";

// Icons
import { FaUserMd, FaUserInjured, FaCalendarAlt, FaSignOutAlt } from "react-icons/fa";

function Dashboard() {
  const navigate = useNavigate();

  function handleLogout() {
    navigate("/");
  }

  return (
    <div
      className="dashboard-bg"
      style={{ backgroundImage: `url(${dashboardBg})` }}
    >
      {/* NAVBAR */}
      <Navbar bg="light" className="px-4 shadow-sm">
        <Navbar.Brand className="fw-bold">
          Hospital Management System
        </Navbar.Brand>

        <Button variant="outline-danger" onClick={handleLogout}>
          <FaSignOutAlt className="me-2" />
          Logout
        </Button>
      </Navbar>

      {/* MAIN CONTENT */}
      <Container fluid className="dashboard-container">
        <Row>
          <Col md={4} className="dashboard-left">
            <h2 className="dashboard-title">Dashboard</h2>

            <Card
              className="dashboard-card animate-card"
              onClick={() => navigate("/doctors")}
            >
              <Card.Body className="d-flex align-items-center gap-3">
                <FaUserMd size={22} />
                <span>Doctors</span>
              </Card.Body>
            </Card>

            <Card
              className="dashboard-card animate-card"
              onClick={() => navigate("/patients")}
            >
              <Card.Body className="d-flex align-items-center gap-3">
                <FaUserInjured size={22} />
                <span>Patients</span>
              </Card.Body>
            </Card>

            <Card
              className="dashboard-card animate-card"
              onClick={() => navigate("/appointments")}
            >
              <Card.Body className="d-flex align-items-center gap-3">
                <FaCalendarAlt size={22} />
                <span>Appointments</span>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default Dashboard;
