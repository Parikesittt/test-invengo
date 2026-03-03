import styled from "styled-components";

export const Tabs = styled.div`
  display: flex;
  background: #f1f5f2;
  border-radius: 12px;
  padding: 4px;
  margin: 20px 0;
`;

export const Tab = styled.button`
  flex: 1;
  padding: 10px 0;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  background: ${({ active }) => (active ? "white" : "transparent")};
  font-weight: 500;
  transition: 0.2s;
`;
