import styled from "styled-components";

export const Wrapper = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #eef2ef;
`;

export const Card = styled.div`
  width: 380px;
  padding: 32px;
  background: white;
  border-radius: 18px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
  text-align: center;
`;

export const Title = styled.h2`
  margin: 12px 0 4px;
`;

export const Subtitle = styled.p`
  color: #6b7280;
  font-size: 14px;
`;
