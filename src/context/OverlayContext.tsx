import { createContext, useContext, useState, type ReactNode } from "react";
import styled from "styled-components";

type OverlayContextType = {
  isActive: boolean;
  showOverlay: () => void;
  hideOverlay: () => void;
};

const OverlayContext = createContext<OverlayContextType | undefined>(undefined);

export function OverlayProvider({ children }: { children: ReactNode }) {
  const [isActive, setIsActive] = useState(false);

  const showOverlay = () => setIsActive(true);
  const hideOverlay = () => setIsActive(false);

  return (
    <OverlayContext.Provider value={{ isActive, showOverlay, hideOverlay }}>
      {children}
      <Overlay $active={isActive} />
    </OverlayContext.Provider>
  );
}

export function useOverlay() {
  const context = useContext(OverlayContext);
  if (!context) throw new Error("useOverlay must be used within an OverlayProvider");
  return context;
}

const Overlay = styled.div<{ $active: boolean }>`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(2px);
  z-index: 10;

  /* Плавная анимация появления/исчезновения */
  opacity: ${({ $active }) => ($active ? 1 : 0)};
  pointer-events: ${({ $active }) => ($active ? "auto" : "none")};
  transition: opacity 0.5s ease;
`;
