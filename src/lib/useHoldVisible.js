import { useRef, useState } from 'react';
export default function useHoldVisible(ms = 1000) {
  const timer = useRef(null);
  const [visible, setVisible] = useState(false);
  const [down, setDown] = useState(false);
  const start = () => {
    setDown(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => { if (down) setVisible(true); }, ms);
  };
  const end = () => {
    setDown(false);
    clearTimeout(timer.current);
    setVisible(false);
  };
  return { visible, start, end };
}