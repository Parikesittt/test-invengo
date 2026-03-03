import React, { useState } from "react";
import styled from "styled-components";

export default function NoteCard({ note, onDelete, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(note.title);
  const [content, setContent] = useState(note.content);
  const [author, setAuthor] = useState(note.author);

  const handleUpdate = async () => {
    await onUpdate(note._id, { title, content, author });
    setIsEditing(false);
  };

  return (
    <Card>
      {isEditing ? (
        <>
          <Input value={title} onChange={(e) => setTitle(e.target.value)} />
          <Input value={author} onChange={(e) => setAuthor(e.target.value)} />
          <Textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
          <ButtonGroup>
            <SaveButton onClick={handleUpdate}>Save</SaveButton>
            <CancelButton onClick={() => setIsEditing(false)}>
              Cancel
            </CancelButton>
          </ButtonGroup>
        </>
      ) : (
        <>
          <Header>
            <Title>{note.title}</Title>
            <Author>{note.author}</Author>
          </Header>
          <Content>{note.content}</Content>
          <Footer>
            <small>{new Date(note.createdAt).toLocaleString()}</small>
          </Footer>

          <ButtonGroup>
            <EditButton onClick={() => setIsEditing(true)}>Edit</EditButton>
            <DeleteButton onClick={() => onDelete(note._id)}>
              Delete
            </DeleteButton>
          </ButtonGroup>
        </>
      )}
    </Card>
  );
}

const Card = styled.div`
  background: #1e1e2f;
  padding: 20px;
  border-radius: 12px;
  color: white;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
`;

const Title = styled.h3`
  margin: 0;
`;

const Author = styled.span`
  font-size: 12px;
  color: #aaa;
`;

const Content = styled.p`
  margin-top: 15px;
`;

const Footer = styled.div`
  margin-top: 10px;
  color: #777;
`;

const ButtonGroup = styled.div`
  margin-top: 15px;
  display: flex;
  gap: 10px;
`;

const EditButton = styled.button`
  background: #0984e3;
  border: none;
  padding: 8px 12px;
  color: white;
  cursor: pointer;
`;

const DeleteButton = styled.button`
  background: #d63031;
  border: none;
  padding: 8px 12px;
  color: white;
  cursor: pointer;
`;

const SaveButton = styled.button`
  background: #00b894;
  border: none;
  padding: 8px 12px;
  color: white;
`;

const CancelButton = styled.button`
  background: #636e72;
  border: none;
  padding: 8px 12px;
  color: white;
`;

const Input = styled.input`
  padding: 8px;
  margin-bottom: 10px;
  border-radius: 6px;
  border: none;
`;

const Textarea = styled.textarea`
  padding: 8px;
  margin-bottom: 10px;
  border-radius: 6px;
  border: none;
`;
