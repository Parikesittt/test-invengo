import styled from "styled-components";

const BarWrapper = styled.div`
  height: 8px;
  background: #e5e7eb;
  border-radius: 6px;
  margin-top: 8px;
`;

const Fill = styled.div`
  height: 100%;
  width: ${({ percent }) => percent}%;
  background: #65f000;
  border-radius: 6px;
`;

export default function ProgressBar({ percent }) {
  return (
    <BarWrapper>
      <Fill percent={percent} />
    </BarWrapper>
  );
}
