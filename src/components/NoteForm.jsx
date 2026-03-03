import React, { useState } from "react";
import styled from "styled-components";

export default function NoteForm({ onSuccess }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [author, setAuthor] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    onSuccess({
      title,
      content,
      author,
    });

    setTitle("");
    setContent("");
    setAuthor("");
  };

  return (
    <Form onSubmit={handleSubmit}>
      <h2>Create Note</h2>

      <Input
        placeholder="Author"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
      />

      <Input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <Textarea
        placeholder="Content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      <Button disabled={loading}>{loading ? "Posting..." : "Post Note"}</Button>
    </Form>
  );
}

const Form = styled.form`
  background: #151521;
  padding: 25px;
  border-radius: 12px;
  margin-bottom: 40px;
  display: flex;
  flex-direction: column;
  gap: 15px;
`;

const Input = styled.input`
  padding: 12px;
  border-radius: 8px;
  border: none;
  outline: none;
`;

const Textarea = styled.textarea`
  padding: 12px;
  border-radius: 8px;
  border: none;
  min-height: 100px;
  resize: none;
`;

const Button = styled.button`
  padding: 12px;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  background: linear-gradient(45deg, #6c5ce7, #00cec9);
  color: white;
  font-weight: bold;
`;
