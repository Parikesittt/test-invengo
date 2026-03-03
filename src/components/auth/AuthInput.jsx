import styled from "styled-components";

const Wrapper = styled.div`
  text-align: left;
  margin-bottom: 14px;
`;

const Label = styled.label`
  font-size: 14px;
`;

const Field = styled.div`
  display: flex;
  align-items: center;
  margin-top: 6px;
  border: 1px solid #d1d5db;
  border-radius: 12px;
  padding: 10px 12px;

  &:focus-within {
    border-color: #65f000;
  }
`;

const Prefix = styled.span`
  margin-right: 6px;
  color: #6b7280;
`;

const Input = styled.input`
  border: none;
  outline: none;
  width: 100%;
  font-size: 14px;
`;

const Error = styled.div`
  color: #ef4444;
  font-size: 12px;
  margin-top: 4px;
`;

export default function AuthInput({
  label,
  name,
  form,
  setForm,
  error,
  prefix,
  ...props
}) {
  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [name]: e.target.value,
    }));
  };

  return (
    <Wrapper>
      <Label>{label}</Label>

      <Field>
        {prefix && <Prefix>{prefix}</Prefix>}

        <Input
          name={name}
          value={form[name] || ""}
          onChange={handleChange}
          {...props}
        />
      </Field>

      {error && <Error>{error}</Error>}
    </Wrapper>
  );
}
