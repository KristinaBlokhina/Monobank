import React from 'react';
import styled from 'styled-components';

const ButtonsContainer = styled.div`
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
  flex-wrap: wrap;
`;

const PresetButton = styled.button`
  flex: 1;
  min-width: 80px;
  padding: 10px;
  background: #f5f5f5;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background: #4A3AFF;
    color: white;
    border-color: #4A3AFF;
  }
`;

const PresetButtons = ({ onPresetClick }) => {
  const presets = [100, 500, 1000];

  return (
    <ButtonsContainer>
      {presets.map((value) => (
        <PresetButton
          key={value}
          onClick={() => onPresetClick(value)}
        >
          {value} ₴
        </PresetButton>
      ))}
    </ButtonsContainer>
  );
};

export default PresetButtons;