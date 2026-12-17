import { useEffect } from 'react';
import Hero from './components/Hero';
import { Banking, CashCard, Payments } from './components/Features';
import Investing from './components/Investing';
import './App.css';

const DESIGN_WIDTH = 1366;
const MOBILE_BREAKPOINT = 768;
const MOBILE_STAGE_WIDTH = 800;

function useStageScale() {
  useEffect(() => {
    const update = () => {
      const width = document.documentElement.clientWidth;
      const base = width < MOBILE_BREAKPOINT ? MOBILE_STAGE_WIDTH : DESIGN_WIDTH;
      document.documentElement.style.setProperty('--scale', String(width / base));
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);
}

function App() {
  useStageScale();

  return (
    <main>
      <Hero />
      <Payments />
      <Banking />
      <CashCard />
      <Investing />
    </main>
  );
}

export default App;
