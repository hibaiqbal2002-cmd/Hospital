import { Container, Form, Button, Card } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
  const navigate = useNavigate();

  function handleLogin(e) {
    e.preventDefault();
    navigate("/dashboard");
  }

  return (
    <div className="login-bg">
      <Container className="d-flex justify-content-center align-items-center vh-100">
        <Card className="login-card shadow-lg">
          <Card.Body>
            <h2 className="text-center mb-2 text-primary">
              Hospital Management System
            </h2>
            <p className="text-center text-muted mb-4">
              Secure Login
            </p>

            <Form onSubmit={handleLogin}>
              <Form.Group className="mb-3">
                <Form.Control
                  type="text"
                  placeholder="User ID"
                  className="login-input"
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Control
                  type="password"
                  placeholder="Password"
                  className="login-input"
                  required
                />
              </Form.Group>

              <Button
                type="submit"
                variant="primary"
                className="w-100 login-btn"
              >
                Login
              </Button>
            </Form>
          </Card.Body>
        </Card>
      </Container>
    </div>
  );
}

export default Login;

