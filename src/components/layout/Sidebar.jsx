import styled from "styled-components";
import { Link } from "react-router-dom";

const Wrapper = styled.div`
  width: 240px;
  background: white;
  padding: 30px 20px;
  border-right: 1px solid #e5e7eb;
`;

const Logo = styled.h2`
  margin-bottom: 40px;
`;

const MenuItem = styled.div`
  padding: 10px 12px;
  border-radius: 10px;
  margin-bottom: 10px;
  cursor: pointer;

  &:hover {
    background: #f3f5f4;
  }
`;

const Logout = styled(Link)`
  margin-top: auto;
  color: #ef4444;
  cursor: pointer;
`;

export default function Sidebar() {
  return (
    <Wrapper>
      <Logo>InvenGo</Logo>

      <MenuItem>Dasbor</MenuItem>
      <MenuItem>Daftar Inventaris</MenuItem>
      <MenuItem>Analisis AI</MenuItem>

      <Logout to="/login">Keluar</Logout>
    </Wrapper>
  );
}
