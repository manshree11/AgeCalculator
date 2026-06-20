import { useState } from 'react';

const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];

function getStage(age) {
  if (age < 0) return { emoji: '⏳', label: 'Future', message: "that date hasn't happened yet" };
  if (age < 13) return { emoji: '👶', label: 'Kid', message: 'Enjoy being a kid' };
  if (age < 20) return { emoji: '🧒', label: 'Teenager', message: 'Teenage chaos mode' };
  if (age < 40) return { emoji: '🧑', label: 'Adult', message: 'Prime years, no cap' };
  if (age < 60) return { emoji: '🧑‍🦳', label: 'Middle-aged', message: 'Wisdom unlocked' };
  return { emoji: '🧓', label: 'Elder', message: 'Legend status achieved' };
}

export default function AgeCalculator() {
  const today = new Date();
  const [name, setName] = useState('');
  const [day, setDay] = useState(1);
  const [month, setMonth] = useState(0);
  const [year, setYear] = useState(2000);
  const [result, setResult] = useState(null);
  const [pulse, setPulse] = useState(false);

  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const calculateAge = () => {
    const birth = new Date(year, month, day);
    let age = today.getFullYear() - birth.getFullYear();
    const m = today.getMonth() - birth.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--;
    const who = name.trim() || 'Friend';
    const stage = getStage(age);
    setResult({ age, who, stage });
    setPulse(true);
    setTimeout(() => setPulse(false), 700);
  };

  const fieldClass =
    "w-full bg-black border border-cyan-400/30 rounded-lg px-4 py-3 text-white text-sm font-medium " +
    "focus:outline-none focus:ring-2 focus:ring-fuchsia-400/60 focus:border-fuchsia-400/60 " +
    "hover:border-cyan-400/50 transition-all duration-200 appearance-none";

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-6 font-sans relative overflow-hidden">
      {/* ambient glow blobs */}
      <div className="pointer-events-none absolute -top-32 -left-32 w-96 h-96 bg-fuchsia-600/10 rounded-full blur-[100px]" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 w-96 h-96 bg-cyan-500/10 rounded-full blur-[100px]" />
      <div className="pointer-events-none absolute top-1/3 right-1/4 w-64 h-64 bg-violet-600/5 rounded-full blur-[90px]" />

      <div className="w-full max-w-md relative z-10">
        <div className="mb-7 text-center">
          <p className="text-cyan-300/50 text-[11px] tracking-[0.35em] uppercase mb-2">Time, measured</p>
          <h1 className="text-4xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-fuchsia-400 to-violet-400 drop-shadow-[0_0_18px_rgba(217,70,239,0.25)]">
            Age Calculator
          </h1>
        </div>

        {result && (
          <div
            className={`mb-6 rounded-xl border-2 border-fuchsia-400/60 bg-black
              px-5 py-4 shadow-[0_0_35px_rgba(217,70,239,0.35)] transition-transform duration-300 ${pulse ? 'scale-[1.02]' : 'scale-100'}`}
          >
            <div className="flex items-center gap-4">
              <span className="text-5xl drop-shadow-[0_0_12px_rgba(217,70,239,0.5)]">{result.stage.emoji}</span>
              <div>
                <p className="text-fuchsia-300/80 text-[11px] uppercase tracking-wider font-semibold mb-0.5">{result.stage.label}</p>
                <p className="text-white text-base font-medium leading-relaxed drop-shadow-[0_0_8px_rgba(34,211,238,0.5)]">
                  {result.who}, you are {result.age} years old. {result.stage.message}.
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="bg-black border border-cyan-400/20 rounded-2xl p-6 space-y-5
          shadow-[0_0_60px_rgba(34,211,238,0.1)] ring-1 ring-white/5">

          <div>
            <label className="block text-[11px] text-cyan-300/60 mb-1.5 uppercase tracking-wider">Full name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Sandeep Kumar"
              className={fieldClass}
            />
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-[11px] text-cyan-300/60 mb-1.5 uppercase tracking-wider">Day</label>
              <select value={day} onChange={(e) => setDay(Number(e.target.value))} className={fieldClass}>
                {[...Array(daysInMonth)].map((_, i) => (
                  <option key={i + 1} value={i + 1} className="bg-black">{i + 1}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[11px] text-cyan-300/60 mb-1.5 uppercase tracking-wider">Month</label>
              <select value={month} onChange={(e) => setMonth(Number(e.target.value))} className={fieldClass}>
                {MONTHS.map((m, i) => (
                  <option key={m} value={i} className="bg-black">{m.slice(0, 3)}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[11px] text-cyan-300/60 mb-1.5 uppercase tracking-wider">Year</label>
              <select value={year} onChange={(e) => setYear(Number(e.target.value))} className={fieldClass}>
                {[...Array(100)].map((_, i) => {
                  const y = today.getFullYear() - i;
                  return <option key={y} value={y} className="bg-black">{y}</option>;
                })}
              </select>
            </div>
          </div>

          <button
            onClick={calculateAge}
            className="w-full relative font-semibold rounded-lg py-3 text-[#05060a] overflow-hidden group
              bg-gradient-to-r from-cyan-300 via-fuchsia-300 to-violet-300
              shadow-[0_0_25px_rgba(217,70,239,0.4)]
              hover:shadow-[0_0_40px_rgba(217,70,239,0.6)]
              active:scale-[0.98] transition-all duration-200"
          >
            <span className="relative z-10">Calculate age</span>
          </button>
        </div>

        <p className="text-center text-cyan-200/30 text-xs mt-5 tracking-wide">Built with React by Manshree Dhamgaye❤️ </p>
      </div>
    </div>
  );
}