import { useEffect, useState } from 'react';
import type { Card } from '../types';
import { getAllCards } from '../api/cards';
import Loader from '../components/Loader';
import CardView from '../components/CardView';
import styled from "styled-components";


const CardsContainer = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: 30px;
`

export default function AllCardsPage() {
  const [cards, setCards] = useState<Card[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const data = await getAllCards();
        setCards(data);
      } catch (err) {
        console.error(err);
        setError('Не удалось загрузить карточки');
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) return <Loader />;
  if (error) return <p style={{ color: 'red' }}>{error}</p>;

  return (
    <div>
      <h1>Все карточки</h1>
      {cards.length === 0 ? (
        <p>Пока нет карточек.</p>
      ) : (
        <CardsContainer>
          {cards.map((card) => (
            <CardView
              key={card._id}
              card={card}
              onReview={undefined}
            />
          ))}
        </CardsContainer>
      )}
    </div>
  );
}
