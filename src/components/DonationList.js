import React from 'react';
import styled from 'styled-components';

const ListContainer = styled.div`
  padding: 24px;
  background: #f9f9f9;
  border-top: 1px solid #eee;
`;

const ListTitle = styled.h3`
  margin-bottom: 16px;
  color: #333;
`;

const DonationItem = styled.div`
  background: white;
  padding: 16px;
  border-radius: 8px;
  margin-bottom: 10px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
`;

const DonationHeader = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 8px;
`;

const DonationName = styled.span`
  font-weight: bold;
  color: #333;
`;

const DonationAmount = styled.span`
  font-weight: bold;
  color: #4A3AFF;
`;

const DonationComment = styled.p`
  color: #666;
  font-size: 14px;
  margin-bottom: 4px;
`;

const DonationDate = styled.span`
  color: #999;
  font-size: 12px;
`;

const EmptyMessage = styled.p`
  text-align: center;
  color: #999;
  padding: 20px;
`;

const DonationList = ({ donations }) => {
  return (
    <ListContainer>
      <ListTitle>Останні пожертвування</ListTitle>
      {donations.length === 0 ? (
        <EmptyMessage>Поки що немає пожертвувань</EmptyMessage>
      ) : (
        donations.map((donation) => (
          <DonationItem key={donation.id}>
            <DonationHeader>
              <DonationName>{donation.name}</DonationName>
              <DonationAmount>+{donation.amount} ₴</DonationAmount>
            </DonationHeader>
            {donation.comment && (
              <DonationComment>{donation.comment}</DonationComment>
            )}
            <DonationDate>{donation.date}</DonationDate>
          </DonationItem>
        ))
      )}
    </ListContainer>
  );
};

export default DonationList;