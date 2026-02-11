import { useState } from "react";
import { Container, Form, Button, Table } from "react-bootstrap";

function Doctors() {
  const [doctors, setDoctors] = useState([]);
  const [name, setName] = useState("");
  const [specialization, setSpecialization] = useState("");

  function addDoctor(e) {
    e.preventDefault();

    const newDoctor = {
      id: Date.now(),
      name,
      specialization,
    };

    setDoctors([...doctors, newDoctor]);
    setName("");
    setSpecialization("");
  }

  function deleteDoctor(id) {
    setDoctors(doctors.filter((doctor) => doctor.id !== id));
  }

  return (
    <Container className="mt-4">
      <h3 className="mb-3">Doctors Management</h3>

      <Form onSubmit={addDoctor} className="mb-4">
        <Form.Group className="mb-2">
          <Form.Control
            type="text"
            placeholder="Doctor Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </Form.Group>

        <Form.Group className="mb-2">
          <Form.Control
            type="text"
            placeholder="Specialization"
            value={specialization}
            onChange={(e) => setSpecialization(e.target.value)}
            required
          />
        </Form.Group>

        <Button type="submit">Add Doctor</Button>
      </Form>

      <Table bordered hover>
        <thead>
          <tr>
            <th>Name</th>
            <th>Specialization</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {doctors.map((doctor) => (
            <tr key={doctor.id}>
              <td>{doctor.name}</td>
              <td>{doctor.specialization}</td>
              <td>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => deleteDoctor(doctor.id)}
                >
                  Delete
                </Button>
              </td>
            </tr>
          ))}

          {doctors.length === 0 && (
            <tr>
              <td colSpan="3" className="text-center">
                No doctors added yet
              </td>
            </tr>
          )}
        </tbody>
      </Table>
    </Container>
  );
}

export default Doctors;
