import React, { useState } from 'react';

export const CalculatorApp: React.FC = () => {
  const [display, setDisplay] = useState('0');
  const [equation, setEquation] = useState('');

  const handleNum = (num: string) => {
    setDisplay(prev => prev === '0' ? num : prev + num);
  };

  const handleOp = (op: string) => {
    setEquation(display + ' ' + op + ' ');
    setDisplay('0');
  };

  const handleCalculate = () => {
    try {
      const full = equation + display;
      const res = eval(full);
      setDisplay(String(res));
      setEquation('');
    } catch {
      setDisplay('Error');
    }
  };

  const handleClear = () => {
    setDisplay('0');
    setEquation('');
  };

  return (
    <div className="flex-1 flex flex-col bg-slate-950 text-slate-100 p-4 select-none">
      <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl mb-4 text-right">
        <div className="text-xs text-slate-400 font-mono h-4">{equation}</div>
        <div className="text-2xl font-bold font-mono text-white tracking-wider">{display}</div>
      </div>

      <div className="grid grid-cols-4 gap-2 flex-1">
        <button onClick={handleClear} className="bg-red-600/20 text-red-400 hover:bg-red-600/30 rounded-xl font-semibold text-sm">C</button>
        <button onClick={() => setDisplay(String(Number(display) * -1))} className="bg-slate-800 hover:bg-slate-700 rounded-xl font-semibold text-sm">+/-</button>
        <button onClick={() => setDisplay(String(Number(display) / 100))} className="bg-slate-800 hover:bg-slate-700 rounded-xl font-semibold text-sm">%</button>
        <button onClick={() => handleOp('/')} className="bg-blue-600 text-white hover:bg-blue-500 rounded-xl font-semibold text-sm">÷</button>

        <button onClick={() => handleNum('7')} className="bg-slate-800/80 hover:bg-slate-800 rounded-xl font-semibold text-sm">7</button>
        <button onClick={() => handleNum('8')} className="bg-slate-800/80 hover:bg-slate-800 rounded-xl font-semibold text-sm">8</button>
        <button onClick={() => handleNum('9')} className="bg-slate-800/80 hover:bg-slate-800 rounded-xl font-semibold text-sm">9</button>
        <button onClick={() => handleOp('*')} className="bg-blue-600 text-white hover:bg-blue-500 rounded-xl font-semibold text-sm">×</button>

        <button onClick={() => handleNum('4')} className="bg-slate-800/80 hover:bg-slate-800 rounded-xl font-semibold text-sm">4</button>
        <button onClick={() => handleNum('5')} className="bg-slate-800/80 hover:bg-slate-800 rounded-xl font-semibold text-sm">5</button>
        <button onClick={() => handleNum('6')} className="bg-slate-800/80 hover:bg-slate-800 rounded-xl font-semibold text-sm">6</button>
        <button onClick={() => handleOp('-')} className="bg-blue-600 text-white hover:bg-blue-500 rounded-xl font-semibold text-sm">-</button>

        <button onClick={() => handleNum('1')} className="bg-slate-800/80 hover:bg-slate-800 rounded-xl font-semibold text-sm">1</button>
        <button onClick={() => handleNum('2')} className="bg-slate-800/80 hover:bg-slate-800 rounded-xl font-semibold text-sm">2</button>
        <button onClick={() => handleNum('3')} className="bg-slate-800/80 hover:bg-slate-800 rounded-xl font-semibold text-sm">3</button>
        <button onClick={() => handleOp('+')} className="bg-blue-600 text-white hover:bg-blue-500 rounded-xl font-semibold text-sm">+</button>

        <button onClick={() => handleNum('0')} className="col-span-2 bg-slate-800/80 hover:bg-slate-800 rounded-xl font-semibold text-sm">0</button>
        <button onClick={() => handleNum('.')} className="bg-slate-800/80 hover:bg-slate-800 rounded-xl font-semibold text-sm">.</button>
        <button onClick={handleCalculate} className="bg-blue-600 text-white hover:bg-blue-500 rounded-xl font-semibold text-sm shadow-lg shadow-blue-600/30">=</button>
      </div>
    </div>
  );
};
