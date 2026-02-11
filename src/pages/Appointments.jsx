import { useState } from "react";
import { Container, Form, Button, Table } from "react-bootstrap";

function Appointments() {
  const [appointments, setAppointments] = useState([]);
  const [patient, setPatient] = useState("");
  const [doctor, setDoctor] = useState("");
  const [date, setDate] = useState("");

  function addAppointment(e) {
    e.preventDefault();

    const newAppointment = {
      id: Date.now(),
      patient,
      doctor,
      date,
    };

    setAppointments([...appointments, newAppointment]);
    setPatient("");
    setDoctor("");
    setDate("");
  }

  function deleteAppointment(id) {
    setAppointments(
      appointments.filter((appointment) => appointment.id !== id)
    );
  }

  return (
    <Container className="mt-4">
      <h3 className="mb-3">Appointments</h3>

      <Form onSubmit={addAppointment} className="mb-4">
        <Form.Group className="mb-2">
          <Form.Control
            type="text"
            placeholder="Patient Name"
            value={patient}
            onChange={(e) => setPatient(e.target.value)}
            required
          />
        </Form.Group>

        <Form.Group className="mb-2">
          <Form.Control
            type="text"
            placeholder="Doctor Name"
            value={doctor}
            onChange={(e) => setDoctor(e.target.value)}
            required
          />
        </Form.Group>

        <Form.Group className="mb-2">
          <Form.Control
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />
        </Form.Group>

        <Button type="submit">Add Appointment</Button>
      </Form>

      <Table bordered hover>
        <thead>
          <tr>
            <th>Patient</th>
            <th>Doctor</th>
            <th>Date</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {appointments.map((a) => (
            <tr key={a.id}>
              <td>{a.patient}</td>
              <td>{a.doctor}</td>
              <td>{a.date}</td>
              <td>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => deleteAppointment(a.id)}
                >
                  Delete
                </Button>
              </td>
            </tr>
          ))}

          {appointments.length === 0 && (
            <tr>
              <td colSpan="4" className="text-center">
                No appointments scheduled
              </td>
            </tr>
          )}
        </tbody>
      </Table>
    </Container>
  );
}

export default Appointments;
