import React from 'react';
import styled from 'styled-components';

const HeaderContainer = styled.div`
  background: linear-gradient(135deg, #6B5AFF 0%, #4A3AFF 100%);
  color: white;
  padding: 24px;
  text-align: center;
`;

const Title = styled.h1`
  font-size: 24px;
  margin-bottom: 8px;
`;

const Subtitle = styled.p`
  font-size: 14px;
  opacity: 0.9;
`;

const Header = () => {
  return (
    <HeaderContainer>
      <Title>monobank</Title>
      <Subtitle>Благодійний збір</Subtitle>
    </HeaderContainer>
  );
};

export default Header;