import styled from "styled-components";

const Line = styled.div`
  display: flex;
  align-items: center;
  margin: 18px 0;
  font-size: 12px;
  color: #6b7280;

  &::before,
  &::after {
    content: "";
    flex: 1;
    height: 1px;
    background: #e5e7eb;
    margin: 0 10px;
  }
`;

export default function Divider() {
  return <Line>ATAU LANJUT DENGAN</Line>;
}
