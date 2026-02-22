import React from 'react';
import styled from 'styled-components';

const ProgressContainer = styled.div`
  padding: 24px;
  background: white;
  border-bottom: 1px solid #eee;
`;

const ProgressHeader = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 12px;
  font-weight: bold;
`;

const ProgressAmount = styled.span`
  color: #4A3AFF;
  font-size: 18px;
`;

const ProgressTarget = styled.span`
  color: #999;
  font-size: 14px;
`;

const ProgressBarContainer = styled.div`
  width: 100%;
  height: 12px;
  background: #f0f0f0;
  border-radius: 6px;
  overflow: hidden;
`;

const ProgressFill = styled.div`
  height: 100%;
  background: linear-gradient(90deg, #6B5AFF, #4A3AFF);
  width: ${props => props.percentage}%;
  transition: width 0.3s ease;
`;

const ProgressBar = ({ total, current }) => {
  const percentage = Math.min((current / total) * 100, 100);
  
  return (
    <ProgressContainer>
      <ProgressHeader>
        <ProgressAmount>{current.toLocaleString()} ₴</ProgressAmount>
        <ProgressTarget>з {total.toLocaleString()} ₴</ProgressTarget>
      </ProgressHeader>
      <ProgressBarContainer>
        <ProgressFill percentage={percentage} />
      </ProgressBarContainer>
    </ProgressContainer>
  );
};

export default ProgressBar;