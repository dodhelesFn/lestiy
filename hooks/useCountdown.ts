
import { useState, useEffect } from 'react';
import type { Countdown } from '../types';

const MONTHS_ID = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
const pad = (n: number) => String(n).padStart(2, '0');

export const useCountdown = (birthDate: string) => {
  const getAge = (born: Date, now: Date = new Date()): number => {
    let age = now.getFullYear() - born.getFullYear();
    const m = now.getMonth() - born.getMonth();
    if (m < 0 || (m === 0 && now.getDate() < born.getDate())) {
        age--;
    }
    return age;
  };

  const getNextBirthday = (born: Date, now: Date = new Date()): Date => {
    let next = new Date(now.getFullYear(), born.getMonth(), born.getDate());
    if (next < now) {
      next.setFullYear(next.getFullYear() + 1);
    }
    return next;
  };

  const formatDateID = (dt: Date): string => `${pad(dt.getDate())} ${MONTHS_ID[dt.getMonth()]} ${dt.getFullYear()}`;

  const calculateState = () => {
    const born = new Date(birthDate);
    const now = new Date();
    
    const age = getAge(born, now);
    const nextBirthday = getNextBirthday(born, now);
    
    let lastBirthday = new Date(now.getFullYear(), born.getMonth(), born.getDate());
    if(now < lastBirthday) {
        lastBirthday.setFullYear(lastBirthday.getFullYear() - 1);
    }

    const totalDuration = nextBirthday.getTime() - lastBirthday.getTime();
    const elapsedDuration = now.getTime() - lastBirthday.getTime();
    const progress = (elapsedDuration / totalDuration) * 100;

    let diffMs = nextBirthday.getTime() - now.getTime();
    diffMs = diffMs < 0 ? 0 : diffMs;
    const diffSecs = Math.floor(diffMs / 1000);
    const days = Math.floor(diffSecs / 86400);
    const hours = Math.floor((diffSecs % 86400) / 3600);
    const minutes = Math.floor((diffSecs % 3600) / 60);
    const seconds = diffSecs % 60;
    
    return {
      age,
      nextBirthdayDate: formatDateID(nextBirthday),
      countdown: { days, hours, minutes, seconds },
      progress,
    };
  };

  const [countdownState, setCountdownState] = useState(calculateState);

  useEffect(() => {
    const interval = setInterval(() => {
      setCountdownState(calculateState);
    }, 1000);

    return () => clearInterval(interval);
     // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [birthDate]);

  return countdownState;
};
