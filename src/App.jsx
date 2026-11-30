import { useState } from "react";
import MainLayout from "./layouts/MainLayout";
import { NoteEditor, NotesList } from "./components";

function App() {
  const [currentView, setCurrentView] = useState("list");

  const openEditor = () => setCurrentView("editor");
  const closeEditor = () => setCurrentView("list");

  return (
    <MainLayout
      title={currentView === "editor" ? "Note Editor" : "My Notes"}
      openEditor={openEditor}
    >
      {currentView === "editor" ? (
        <NoteEditor closeEditor={closeEditor} />
      ) : (
        <NotesList openEditor={openEditor} />
      )}
    </MainLayout>
  );
}

export default App;
