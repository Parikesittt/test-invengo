import styled, { keyframes } from "styled-components";

const spin = keyframes`
  to { transform: rotate(360deg); }
`;

const Button = styled.button`
  width: 100%;
  padding: 12px;
  border-radius: 12px;
  border: none;
  background: ${({ disabled }) => (disabled ? "#9ca3af" : "#65f000")};
  font-weight: 600;
  margin-top: 14px;
  cursor: ${({ disabled }) => (disabled ? "not-allowed" : "pointer")};
  transition: 0.15s;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;

  &:active {
    transform: ${({ disabled }) => (disabled ? "none" : "scale(0.98)")};
  }
`;

const Spinner = styled.div`
  width: 16px;
  height: 16px;
  border: 2px solid #000;
  border-top-color: transparent;
  border-radius: 50%;
  animation: ${spin} 0.6s linear infinite;
`;

export default function AuthButton({ children, isLoading, ...props }) {
  return (
    <Button disabled={isLoading || props.disabled} {...props}>
      {isLoading && <Spinner />}
      {isLoading ? "Loading..." : children}
    </Button>
  );
}
