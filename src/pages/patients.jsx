import { useState } from "react";
import { Container, Form, Button, Table } from "react-bootstrap";

function Patients() {
  const [patients, setPatients] = useState([]);
  const [name, setName] = useState("");

  function addPatient(e) {
    e.preventDefault();
    setPatients([...patients, { id: Date.now(), name }]);
    setName("");
  }

  function deletePatient(id) {
    setPatients(patients.filter(p => p.id !== id));
  }

  return (
    <Container className="mt-4">
      <h3>Patients</h3>

      <Form onSubmit={addPatient} className="mb-3">
        <Form.Control
          placeholder="Patient Name"
          value={name}
          onChange={e => setName(e.target.value)}
          required
        />
        <Button type="submit" className="mt-2">Add Patient</Button>
      </Form>

      <Table bordered>
        <tbody>
          {patients.map(p => (
            <tr key={p.id}>
              <td>{p.name}</td>
              <td>
                <Button variant="danger" onClick={() => deletePatient(p.id)}>
                  Delete
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Container>
  );
}

export default Patients;
