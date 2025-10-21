import { useState } from 'react';
import type { Card } from '../types';
import GradeButtons from './GradeButtons';
import styled from 'styled-components';
import { useOverlay } from '../context/OverlayContext';

type Props = {
  card: Card;
  onReview?: (grade: number) => void;
};

const Question = styled.h3`
  font-size: 20px;
  color: #ffffff;
  text-align: center;
`;

const Answer = styled.p`
  font-size: 16px;
  color: #ffffff;
  padding: 10px 0;
  text-align: center;
`;

const CardWrapper = styled.div`
  border: 10px solid rgba(97, 62, 110, 1);
  padding: 20px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  border-radius: 8px;
  background: radial-gradient(circle at center, #80399C 0%, #361562 90%);
  height: 300px;
  width: 200px;
  position: relative;
  z-index: 100;
`;

export default function CardView({ card, onReview }: Props) {
  const [showBack, setShowBack] = useState(false);
  const [showGrade, setShowGrade] = useState(false);
  const { showOverlay, hideOverlay } = useOverlay();

  const handleShowAnswer = () => {
    setShowBack(true);
    showOverlay();
  };

  const handleGradeSelect = (grade: number) => {
    if (onReview) onReview(grade);
    hideOverlay();
    setShowBack(false);
    setShowGrade(false);
  };

  const hideCardBack = () => {
    hideOverlay();
    setShowBack(false);
  };

  return (
    <CardWrapper style={{ zIndex: showBack || showGrade ? 100 : 10 }}>
      <Question>{card.front}</Question>

      {showBack && !showGrade && <Answer>{card.back}</Answer>}
      {showBack && !showGrade && !onReview && <button onClick={hideCardBack}>Закрыть</button>}

      {!showBack ? (
        <button onClick={handleShowAnswer}>Показать ответ</button>
      ) : !showGrade && onReview ? (
        <button
          onClick={() => setShowGrade(true)}
          style={{ marginTop: '1rem' }}
        >
          Оценить
        </button>
      ) : showGrade && onReview ? (
        <GradeButtons onSelect={handleGradeSelect} />
      ) : null}
    </CardWrapper>
  );
}
