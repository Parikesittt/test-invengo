import styled from "styled-components";

const Container = styled.div`
  display: flex;
  min-height: 100vh;
  background: #f3f5f4;
`;

const Main = styled.div`
  flex: 1;
  padding: 40px;
`;

export default function DashboardLayout({ sidebar, children }) {
  return (
    <Container>
      {sidebar}
      <Main>{children}</Main>
    </Container>
  );
}
