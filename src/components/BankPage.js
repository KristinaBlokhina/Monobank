import React, { useState, useEffect } from 'react';
import Header from './Header';
import ProgressBar from './ProgressBar';
import DonationForm from './DonationForm';
import DonationList from './DonationList';
import styled from 'styled-components';

const Container = styled.div`
  max-width: 800px;
  width: 100%;
  background: white;
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  overflow: hidden;
`;

const BankPage = () => {
  // Стан для збереження загальної суми
  const [totalAmount, setTotalAmount] = useState(() => {
    const saved = localStorage.getItem('totalAmount');
    return saved ? JSON.parse(saved) : 12500; // Початкова сума
  });

  const [donations, setDonations] = useState([]);

  // Збереження суми в localStorage при зміні
  useEffect(() => {
    localStorage.setItem('totalAmount', JSON.stringify(totalAmount));
  }, [totalAmount]);

  // Функція обробки платежу
  const handlePayment = (paymentData) => {
    // Виведення в консоль
    console.log('Деталі платежу:', paymentData);
    
    // Додавання до списку донатів
    const newDonation = {
      id: Date.now(),
      amount: paymentData.amount,
      name: paymentData.name || 'Анонім',
      comment: paymentData.comment,
      date: new Date().toLocaleString()
    };
    
    setDonations([newDonation, ...donations]);
    
    // Оновлення загальної суми
    setTotalAmount(prev => prev + Number(paymentData.amount));
  };

  return (
    <Container>
      <Header />
      <ProgressBar total={25000} current={totalAmount} />
      <DonationForm onPayment={handlePayment} />
      <DonationList donations={donations} />
    </Container>
  );
};

export default BankPage;