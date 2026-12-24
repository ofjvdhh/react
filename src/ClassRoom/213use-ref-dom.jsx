import { useState, useEffect, useRef } from 'react';

export const ReffDom = () => {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRynning] = useState(false);

  useEffect(() => {
    if (!isRunning) {
      return;
    }

    const timer = setInterval(() => setTime((prev) => prev + 1), 1);

    return () => clearInterval(timer);
  }, [isRunning]);

  const handleClick = () => {
    setIsRynning(true);
  };
  const handleClick2 = () => {
    setIsRynning(false);
  };
  const handleClick3 = () => {
    setIsRynning(false);
    setTime(0);
  };

  return (
    <div>
      <p>time = {time}</p>
      <button onClick={handleClick}>start</button>
      <button onClick={handleClick2}>pause</button>
      <button onClick={handleClick3}>reset</button>
    </div>
  );
};