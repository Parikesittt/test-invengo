import React from "react";
import styled from "styled-components";
import NoteCard from "./NoteCard";

export default function NotesList({ notes, onDelete, onUpdate }) {
  return (
    <Grid>
      {notes.map((note) => (
        <NoteCard
          key={note._id}
          note={note}
          onDelete={onDelete}
          onUpdate={onUpdate}
        />
      ))}
    </Grid>
  );
}

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;
`;

const Empty = styled.p`
  color: #aaa;
`;
