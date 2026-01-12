
import React, { useState, useEffect } from 'react';

interface PreloaderProps {
  onLoaded: () => void;
}

const Preloader: React.FC<PreloaderProps> = ({ onLoaded }) => {
  const [progress, setProgress] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    let current = 0;
    const interval = setInterval(() => {
      current += Math.floor(Math.random() * 10) + 1;
      if (current >= 100) {
        current = 100;
        clearInterval(interval);
        setTimeout(() => {
          setIsFinished(true);
          onLoaded();
        }, 500);
      }
      setProgress(current);
    }, 30);

    return () => clearInterval(interval);
  }, [onLoaded]);

  return (
    <div id="preloader" className={isFinished ? 'loaded' : ''}>
      <div className="text-6xl font-display font-semibold mb-4 tracking-tighter" id="loader-text">
        {progress}%
      </div>
      <div className="loader-bar">
        <div className="loader-progress" style={{ width: `${progress}%` }}></div>
      </div>
    </div>
  );
};

export default Preloader;
