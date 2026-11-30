import { Navbar, Container, Button, Card } from "react-bootstrap";
import { NotebookPen } from "lucide-react";

function MainLayout({ openEditor, title, children }) {
  return (
    <>
      <Navbar>
        <Container>
          <Navbar.Brand>
            <NotebookPen />
            Notes Manager
          </Navbar.Brand>

          <Button type="button" onClick={openEditor}>
            New Note
          </Button>
        </Container>
      </Navbar>

      <Container>
        <Card>
          <Card.Body>
            <Card.Title>{title}</Card.Title>
            {children}
          </Card.Body>
        </Card>
      </Container>
    </>
  );
}

export default MainLayout;
