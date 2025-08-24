
import React from 'react';
import type { Person } from '../types';
import { useCountdown } from '../hooks/useCountdown';
import { useFadeIn } from '../hooks/useFadeIn';

interface ProfileCardProps {
  person: Person;
  index: number;
}

const CountdownPill: React.FC<{ value: number; label: string }> = ({ value, label }) => (
  <div className="flex-1 text-center bg-white/5 rounded-lg p-2 min-w-[70px]">
    <span className="block text-xl font-semibold text-brand-light">{String(value).padStart(2, '0')}</span>
    <span className="text-xs text-brand-soft uppercase">{label}</span>
  </div>
);

const ProfileCard: React.FC<ProfileCardProps> = ({ person, index }) => {
  const { name, born, role, avatar, story } = person;
  const { age, nextBirthdayDate, countdown, progress } = useCountdown(born);
  const [ref, isVisible] = useFadeIn();

  const isBirthday = countdown.days === 0 && countdown.hours === 0 && countdown.minutes === 0 && countdown.seconds === 0;
  const noteText = isBirthday 
    ? `Selamat ulang tahun, ${name.split(" ")[0]} 🎉`
    : `Menuju ${age + 1} tahun dalam ${countdown.days} hari.`;

  return (
    <div
      ref={ref}
      className={`bg-slate-900/50 backdrop-blur-sm border border-white/10 rounded-2xl p-6 flex flex-col gap-5 transition-all duration-500 transform-gpu hover:border-brand-accent/50 hover:scale-105 hover:shadow-2xl hover:shadow-brand-accent/20 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className="flex items-center gap-4">
        <img src={avatar} alt={name} className="w-16 h-16 rounded-full border-2 border-brand-accent" />
        <div className="flex-1">
          <h3 className="font-semibold text-xl text-brand-light">{name}</h3>
          <p className="text-sm text-brand-soft">Lahir: {new Date(born).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' })}</p>
        </div>
        <span className="text-xs font-medium bg-brand-accent/20 text-brand-accent px-3 py-1 rounded-full">{role}</span>
      </div>

      <div className="flex justify-between text-center">
        <div>
          <div className="text-xs text-brand-soft uppercase tracking-wider">Usia</div>
          <div className="text-2xl font-bold text-brand-light">{age} <span className="text-lg font-medium">th</span></div>
        </div>
        <div>
          <div className="text-xs text-brand-soft uppercase tracking-wider">Ultah Berikutnya</div>
          <div className="text-lg font-bold text-brand-light">{nextBirthdayDate}</div>
        </div>
      </div>

      <div className="flex justify-center gap-2">
        <CountdownPill value={countdown.days} label="Hari" />
        <CountdownPill value={countdown.hours} label="Jam" />
        <CountdownPill value={countdown.minutes} label="Menit" />
        <CountdownPill value={countdown.seconds} label="Detik" />
      </div>
      
      <div>
        <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden">
          <div 
            className="bg-gradient-to-r from-brand-accent to-brand-accent2 h-full rounded-full transition-all duration-1000 ease-out"
            style={{ width: `${progress}%`}}
          ></div>
        </div>
        <p className="text-xs text-brand-soft mt-2 text-center">{noteText}</p>
      </div>

      <div className="bg-white/5 p-3 rounded-lg text-sm text-brand-soft italic mt-auto">
        <p>"{story}"</p>
      </div>
    </div>
  );
};

export default ProfileCard;
