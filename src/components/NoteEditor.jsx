import { Form, Button } from "react-bootstrap";

function NoteEditor({ closeEditor }) {
  return (
    <>
      <Form.Control as="textarea" rows={5} placeholder="Write your note" />
      <div>
        <Button type="button" size="lg" variant="link" onClick={closeEditor}>
          Save
        </Button>
        <Button type="button" size="lg" variant="link" onClick={closeEditor}>
          Delete
        </Button>
      </div>
    </>
  );
}

export default NoteEditor;
