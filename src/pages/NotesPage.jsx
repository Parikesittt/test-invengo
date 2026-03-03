import { useState } from "react";
import styled from "styled-components";
import { useCrud } from "../hooks/useNotes";
import NoteForm from "../components/NoteForm";
import NotesList from "../components/NotesList";
import TasksList from "../components/NotesList";

export default function DashboardPage() {
  const [mode, setMode] = useState("notes");

  const endpoint =
    mode === "notes"
      ? "https://express.pkesitt.my.id/notes"
      : "https://www.harizqi.my.id/notes";

  const { items, loading, createItem, updateItem, deleteItem } =
    useCrud(endpoint);

  return (
    <Container>
      <Header>
        <Switch>
          <button
            onClick={() => setMode("notes")}
            className={mode === "notes" ? "active" : ""}
          >
            Link 1
          </button>
          <button
            onClick={() => setMode("tasks")}
            className={mode === "tasks" ? "active" : ""}
          >
            Link 2
          </button>
        </Switch>
      </Header>

      <NoteForm onSuccess={createItem} />

      {loading ? (
        <p>Loading...</p>
      ) : mode === "notes" ? (
        <NotesList notes={items} onUpdate={updateItem} onDelete={deleteItem} />
      ) : (
        <TasksList notes={items} onDelete={deleteItem} />
      )}
    </Container>
  );
}

const Container = styled.div`
  min-height: 100vh;
  padding: 40px;
  background: #0f0f1a;
  color: white;
`;

const Header = styled.div`
  margin-bottom: 30px;
`;

const Switch = styled.div`
  display: flex;
  gap: 10px;

  button {
    padding: 10px 20px;
    border: none;
    cursor: pointer;
    background: #444;
    color: white;
  }

  .active {
    background: #6c5ce7;
  }
`;
