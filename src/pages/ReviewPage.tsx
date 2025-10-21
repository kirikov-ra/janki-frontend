import { useEffect, useState } from 'react';
import type { Card } from '../types';
import { getTodayCards, reviewCard } from '../api/cards';
import CardView from '../components/CardView';
import Loader from '../components/Loader';

export default function ReviewPage() {
  const [cards, setCards] = useState<Card[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const data = await getTodayCards();
        setCards(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const handleReview = async (grade: number) => {
    const card = cards[currentIndex];
    await reviewCard(card._id, grade);
    setCurrentIndex((i) => i + 1);
  };

  if (loading) return <Loader />;
  if (cards.length === 0) return <p>Нет карточек на сегодня</p>;
  if (currentIndex >= cards.length) return <p>Все карточки повторены ✅</p>;

  return <CardView card={cards[currentIndex]} onReview={handleReview} />;
}
