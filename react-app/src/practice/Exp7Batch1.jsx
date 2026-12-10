import React, { useState, useEffect } from 'react';

export function CounterExample() {
  const [count, setCount] = useState(0);
  return (
    <div className="card">
      <h3>Ex 1: Counter App</h3>
      <p style={{ fontSize: '2rem', fontWeight: 700, margin: '0.5rem 0' }}>{count}</p>
      <div className="btn-group">
        <button className="btn btn-primary" onClick={() => setCount(count + 1)}>Increment</button>
        <button className="btn btn-secondary" onClick={() => setCount(count - 1)}>Decrement</button>
      </div>
    </div>
  );
}

export function TodoExample() {
  const [task, setTask] = useState('');
  const [todos, setTodos] = useState([
    { id: 1, text: 'Walk the dog', done: false },
    { id: 2, text: 'Water the plants', done: true },
  ]);

  const addTodo = (e) => {
    e.preventDefault();
    if (!task.trim()) return;
    setTodos([...todos, { id: Date.now(), text: task.trim(), done: false }]);
    setTask('');
  };

  return (
    <div className="card">
      <h3>Ex 2: TODO List</h3>
      <form onSubmit={addTodo} className="btn-group" style={{ marginBottom: '0.75rem' }}>
        <input className="input" value={task} onChange={(e) => setTask(e.target.value)} placeholder="Add your task" />
        <button type="submit" className="btn btn-primary">Submit</button>
      </form>
      <ul className="entry-list">
        {todos.map((t) => (
          <li key={t.id} className="entry-item">
            <span
              onClick={() => setTodos(todos.map((x) => (x.id === t.id ? { ...x, done: !x.done } : x)))}
              style={{ cursor: 'pointer', textDecoration: t.done ? 'line-through' : 'none' }}
            >
              {t.done ? '✅ ' : '○ '} {t.text}
            </span>
            <button className="btn btn-outline btn-sm" onClick={() => setTodos(todos.filter((x) => x.id !== t.id))}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function TempConverterExample() {
  const [val, setVal] = useState('35');
  const [from, setFrom] = useState('Celsius');
  const [to, setTo] = useState('Fahrenheit');

  const sameUnit = from === to;
  const num = Number(val);
  let converted = '';
  if (!sameUnit && val !== '' && !isNaN(num)) {
    converted = from === 'Celsius' ? ((num * 9) / 5 + 32).toFixed(2) : (((num - 32) * 5) / 9).toFixed(2);
  }

  return (
    <div className="card">
      <h3>Ex 3: Temperature Converter</h3>
      <input className="input" type="number" value={val} onChange={(e) => setVal(e.target.value)} style={{ marginBottom: '0.5rem' }} />
      <div className="btn-group" style={{ marginBottom: '0.75rem' }}>
        <select className="input" value={from} onChange={(e) => setFrom(e.target.value)}>
          <option>Celsius</option>
          <option>Fahrenheit</option>
        </select>
        <select className="input" value={to} onChange={(e) => setTo(e.target.value)}>
          <option>Celsius</option>
          <option>Fahrenheit</option>
        </select>
      </div>
      {sameUnit ? (
        <p className="alert alert-error">Source and target units cannot be the same!</p>
      ) : (
        <p className="card-desc"><strong>{val || 0} {from} = {converted} {to}</strong></p>
      )}
    </div>
  );
}

export function CalculatorApp() {
  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const [res, setRes] = useState(0);
  const [memory, setMemory] = useState(0);

  const calc = (op) => {
    const x = Number(a), y = Number(b);
    if (op === '+') setRes(x + y);
    if (op === '-') setRes(x - y);
    if (op === '*') setRes(x * y);
    if (op === '/') setRes(y !== 0 ? (x / y).toFixed(2) : 'Err');
  };

  return (
    <div className="card">
      <h3>Q1: Calculator (with Memory)</h3>
      <div className="btn-group" style={{ marginBottom: '0.5rem' }}>
        <input className="input" type="number" placeholder="Num 1" value={a} onChange={(e) => setA(e.target.value)} />
        <input className="input" type="number" placeholder="Num 2" value={b} onChange={(e) => setB(e.target.value)} />
      </div>
      <div className="btn-group" style={{ marginBottom: '0.5rem' }}>
        <button className="btn btn-primary btn-sm" onClick={() => calc('+')}>+</button>
        <button className="btn btn-primary btn-sm" onClick={() => calc('-')}>-</button>
        <button className="btn btn-primary btn-sm" onClick={() => calc('*')}>×</button>
        <button className="btn btn-primary btn-sm" onClick={() => calc('/')}>÷</button>
        <button className="btn btn-secondary btn-sm" onClick={() => setMemory(Number(res) || 0)}>M+</button>
        <button className="btn btn-secondary btn-sm" onClick={() => setA(String(memory))}>MR</button>
        <button className="btn btn-outline btn-sm" onClick={() => { setA(''); setB(''); setRes(0); setMemory(0); }}>C</button>
      </div>
      <p>Result: <strong>{res}</strong> | Memory: <strong>{memory}</strong></p>
    </div>
  );
}

export function TipCalculatorApp() {
  const [bill, setBill] = useState('1000');
  const [tipPct, setTipPct] = useState('10');
  const [people, setPeople] = useState('2');

  const totalTip = (Number(bill) * Number(tipPct)) / 100;
  const totalBill = Number(bill) + totalTip;
  const perPerson = Number(people) > 0 ? (totalBill / Number(people)).toFixed(2) : '0.00';

  return (
    <div className="card">
      <h3>Q2: Tip Calculator</h3>
      <div className="form-group"><label>Bill</label><input className="input" type="number" value={bill} onChange={(e) => setBill(e.target.value)} /></div>
      <div className="form-group"><label>Tip %</label><input className="input" type="number" value={tipPct} onChange={(e) => setTipPct(e.target.value)} /></div>
      <div className="form-group"><label>People</label><input className="input" type="number" min="1" value={people} onChange={(e) => setPeople(e.target.value)} /></div>
      <p>Total Tip: <strong>{totalTip.toFixed(2)}</strong> | Per Person: <strong>{perPerson}</strong></p>
    </div>
  );
}

export function StopwatchApp() {
  const [sec, setSec] = useState(0);
  const [running, setRunning] = useState(false);
  const [laps, setLaps] = useState([]);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setSec((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [running]);

  return (
    <div className="card">
      <h3>Q3: Stopwatch with Laps</h3>
      <p style={{ fontSize: '1.75rem', fontWeight: 700 }}>{sec}s</p>
      <div className="btn-group" style={{ margin: '0.5rem 0' }}>
        <button className="btn btn-primary btn-sm" onClick={() => setRunning(true)}>Start</button>
        <button className="btn btn-secondary btn-sm" onClick={() => setRunning(false)}>Pause</button>
        <button className="btn btn-outline btn-sm" onClick={() => setLaps([...laps, sec])}>Lap</button>
        <button className="btn btn-outline btn-sm" onClick={() => { setRunning(false); setSec(0); setLaps([]); }}>Reset</button>
      </div>
      {laps.length > 0 && <p>Laps: {laps.map((l) => `${l}s`).join(', ')}</p>}
    </div>
  );
}
