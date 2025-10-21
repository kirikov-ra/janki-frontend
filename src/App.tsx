import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import AllCardsPage from './pages/AllCardsPage';
import TodayPage from './pages/TodayPage';
import { OverlayProvider } from './context/OverlayContext';




export default function App() {
  return (
    <OverlayProvider>
      <BrowserRouter>
        <nav style={{ marginBottom: '1rem', display: 'flex', gap: '1rem' }}>
          <Link to="/">Все карточки</Link>
          <Link to="/today">Сегодня</Link>
          {/* <Link to="/review">Повторение</Link> */}
        </nav>

        <Routes>
          <Route path="/" element={<AllCardsPage />} />
          <Route path="/today" element={<TodayPage />} />
          {/* <Route path="/review" element={<ReviewPage />} /> */}
        </Routes>
      </BrowserRouter>
    </OverlayProvider>
  );
}
