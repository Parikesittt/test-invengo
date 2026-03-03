import styled from "styled-components";
import NoteForm from "../components/NoteForm";
import NotesList from "../components/NotesList";
import { useCrud } from "../hooks/useNotes";

export default function CrudPage({ title, endpoint }) {
  const { items, loading, createItem, updateItem, deleteItem } =
    useCrud(endpoint);

  return (
    <Container>
      <h1>{title}</h1>

      <NoteForm onSuccess={createItem} />

      {loading ? (
        <p>Loading...</p>
      ) : (
        <NotesList notes={items} onUpdate={updateItem} onDelete={deleteItem} />
      )}
    </Container>
  );
}

const Container = styled.div`
  padding: 40px;
  min-height: 100vh;
`;
