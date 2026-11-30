import { ListGroup } from "react-bootstrap";

const mockNotes = [
  { id: 1, content: "Note #1" },
  { id: 2, content: "Note #2" },
  { id: 3, content: "Note #3" },
];

function NotesList({ openEditor }) {
  return (
    <ListGroup>
      {mockNotes.map((note) => (
        <ListGroup.Item key={note.id} onClick={openEditor} action>
          {note.content}
        </ListGroup.Item>
      ))}
    </ListGroup>
  );
}

export default NotesList;
