import React, { useState } from 'react';
import PresetButtons from './PresetButtons';
import styled from 'styled-components';

const FormContainer = styled.div`
  padding: 24px;
  background: white;
`;

const FormGroup = styled.div`
  margin-bottom: 20px;
`;

const Label = styled.label`
  display: block;
  margin-bottom: 8px;
  color: #333;
  font-weight: 500;
`;

const Input = styled.input`
  width: 100%;
  padding: 12px;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 16px;
  transition: border-color 0.2s;

  &:focus {
    outline: none;
    border-color: #4A3AFF;
  }
`;

const TextArea = styled.textarea`
  width: 100%;
  padding: 12px;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 16px;
  min-height: 80px;
  resize: vertical;

  &:focus {
    outline: none;
    border-color: #4A3AFF;
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 10px;
  margin-top: 20px;
`;

const PaymentButton = styled.button`
  flex: 1;
  padding: 14px;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  transition: background-color 0.2s;

  &.primary {
    background: #4A3AFF;
    color: white;

    &:hover {
      background: #3A2AD9;
    }
  }

  &.secondary {
    background: #f0f0f0;
    color: #333;

    &:hover {
      background: #e0e0e0;
    }
  }
`;

const DonationForm = ({ onPayment }) => {
  const [amount, setAmount] = useState('');
  const [name, setName] = useState('');
  const [comment, setComment] = useState('');

  const handlePresetClick = (value) => {
    setAmount(value.toString());
  };

  const handleSubmit = (type) => {
    if (!amount || Number(amount) <= 0) {
      alert('Будь ласка, введіть суму');
      return;
    }

    const paymentData = {
      amount: Number(amount),
      name: name.trim() || 'Анонім',
      comment: comment.trim(),
      type: type,
      timestamp: new Date().toISOString()
    };

    onPayment(paymentData);

    // Очищення форми
    setAmount('');
    setName('');
    setComment('');
  };

  return (
    <FormContainer>
      <FormGroup>
        <Label>Сума</Label>
        <Input
          type="number"
          placeholder="Введіть суму"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
      </FormGroup>

      <PresetButtons onPresetClick={handlePresetClick} />

      <FormGroup>
        <Label>Ім'я</Label>
        <Input
          type="text"
          placeholder="Ваше ім'я"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </FormGroup>

      <FormGroup>
        <Label>Коментар</Label>
        <TextArea
          placeholder="Ваш коментар (необов'язково)"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />
      </FormGroup>

      <ButtonGroup>
        <PaymentButton 
          className="primary" 
          onClick={() => handleSubmit('card')}
        >
          Оплатити карткою
        </PaymentButton>
        <PaymentButton 
          className="secondary" 
          onClick={() => handleSubmit('google')}
        >
          Google Pay
        </PaymentButton>
      </ButtonGroup>
    </FormContainer>
  );
};

export default DonationForm;