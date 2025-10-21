import { useEffect, useState } from 'react';
import type { Card } from '../types';
import CardView from '../components/CardView';
import { getTodayCards, reviewCard } from '../api/cards';
import Loader from '../components/Loader';

export default function TodayPage() {
  const [cards, setCards] = useState<Card[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const data = await getTodayCards();
        setCards(data);
      } catch (err) {
        console.error(err);
        setError('Не удалось загрузить карточки на сегодня');
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) return <Loader />;
  if (error) return <p style={{ color: 'red' }}>{error}</p>;

  const handleReview = async (id: string, grade: number) => {
    try {
      await reviewCard(id, grade);
      // после успешного review убираем карточку из списка
      setCards((prev) => prev.filter((c) => c._id !== id));
    } catch (err) {
      console.error('Ошибка при обновлении карточки', err);
    }
  };

  return (
    <div>
      <h1>Карточки на сегодня</h1>
      {cards.length === 0 ? (
        <p>Сегодня нет карточек для повторения 🎉</p>
      ) : (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '30px' }}>
          {cards.map((card) => (
            <CardView
              key={card._id}
              card={card}
              onReview={(grade) => handleReview(card._id, grade)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
