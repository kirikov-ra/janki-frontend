import styled from 'styled-components';
import { useOverlay } from '../context/OverlayContext';

const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`

const Title = styled.p`
  color: #ffffff;
  text-align: center;
`

type Props = {
  onSelect: (grade: number) => void;
};




export default function GradeButtons({ onSelect }: Props) {
  const { hideOverlay } = useOverlay();
  return (
    <Container>
      <Title>Насколько сложно было вспомнить?</Title>
      <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
        {[1,2,3,4,5].map((g) => (
          <button key={g} onClick={() => { hideOverlay(); onSelect(g); }}>{g}</button>
        ))}
      </div>
    </Container>
  );
}
