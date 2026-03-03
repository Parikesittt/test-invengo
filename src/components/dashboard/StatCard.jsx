import styled from "styled-components";

const Card = styled.div`
  background: white;
  padding: 20px;
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
`;

const Title = styled.div`
  font-size: 14px;
  color: #6b7280;
`;

const Value = styled.h2`
  margin: 10px 0 4px;
`;

const Desc = styled.div`
  font-size: 12px;
  color: #9ca3af;
`;

export default function StatCard({ title, value, desc }) {
  return (
    <Card>
      <Title>{title}</Title>
      <Value>{value}</Value>
      <Desc>{desc}</Desc>
    </Card>
  );
}
