import type { Card } from '../types';
import { API_BASE_URL } from '../config';

export const getAllCards = async (): Promise<Card[]> => {
  const res = await fetch(`${API_BASE_URL}/cards`);
  if (!res.ok) throw new Error('Ошибка при получении карточек');
  return res.json();
};

export const getTodayCards = async (): Promise<Card[]> => {
  const res = await fetch(`${API_BASE_URL}/cards/today`);
  if (!res.ok) throw new Error('Ошибка при получении карточек на сегодня');
  return res.json();
};

export const reviewCard = async (id: string, grade: number): Promise<Card> => {
  const res = await fetch(`${API_BASE_URL}/cards/${id}/review`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ grade }),
  });
  if (!res.ok) throw new Error('Ошибка при обновлении карточки');
  return res.json();
};

// 🆕 добавляем удаление карточки
export const deleteCard = async (id: string): Promise<void> => {
  const res = await fetch(`${API_BASE_URL}/cards/${id}`, {
    method: 'DELETE',
  });
  if (!res.ok) throw new Error('Ошибка при удалении карточки');
};
