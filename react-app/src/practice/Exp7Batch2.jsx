import React, { useState } from 'react';

export function WeatherApp() {
  const [city, setCity] = useState('Mumbai');
  const [report, setReport] = useState({ temp: '31°C', cond: 'Sunny', forecast: ['32°C', '30°C', '29°C'] });
  const mockDB = {
    Mumbai: { temp: '31°C', cond: 'Humid & Sunny', forecast: ['32°C', '30°C', '31°C'] },
    Pune: { temp: '26°C', cond: 'Pleasant Breeze', forecast: ['27°C', '25°C', '26°C'] },
    Delhi: { temp: '22°C', cond: 'Clear Sky', forecast: ['23°C', '21°C', '20°C'] },
  };

  const checkWeather = (e) => {
    e.preventDefault();
    const key = Object.keys(mockDB).find((k) => k.toLowerCase() === city.trim().toLowerCase());
    setReport(key ? mockDB[key] : { temp: '28°C', cond: 'Partly Cloudy (Offline Demo)', forecast: ['28°C', '27°C', '29°C'] });
  };

  return (
    <div className="card">
      <h3>Q4: Weather App</h3>
      <form onSubmit={checkWeather} className="btn-group" style={{ marginBottom: '0.6rem' }}>
        <input className="input" value={city} onChange={(e) => setCity(e.target.value)} placeholder="City (Mumbai, Pune, Delhi)" />
        <button type="submit" className="btn btn-primary btn-sm">Check</button>
      </form>
      <p><strong>{city}:</strong> {report.temp} — {report.cond}</p>
      <p className="card-desc">3-Day Forecast: {report.forecast.join(' | ')}</p>
    </div>
  );
}

export function ExpenseTrackerApp() {
  const [desc, setDesc] = useState('');
  const [amt, setAmt] = useState('');
  const [cat, setCat] = useState('Food');
  const [type, setType] = useState('Expense');
  const [filter, setFilter] = useState('All');
  const [txns, setTxns] = useState([
    { id: 1, desc: 'Allowance', amt: 2000, cat: 'Income', type: 'Income' },
    { id: 2, desc: 'Lunch', amt: 250, cat: 'Food', type: 'Expense' },
  ]);

  const addTxn = (e) => {
    e.preventDefault();
    if (!desc.trim() || !amt) return;
    setTxns([{ id: Date.now(), desc, amt: Number(amt), cat, type }, ...txns]);
    setDesc(''); setAmt('');
  };

  const balance = txns.reduce((acc, t) => (t.type === 'Income' ? acc + t.amt : acc - t.amt), 0);
  const visible = txns.filter((t) => filter === 'All' || t.cat === filter);

  return (
    <div className="card">
      <h3>Q5: Expense Tracker (Balance: ₹{balance})</h3>
      <form onSubmit={addTxn} className="btn-group" style={{ marginBottom: '0.6rem' }}>
        <input className="input" placeholder="Title" value={desc} onChange={(e) => setDesc(e.target.value)} />
        <input className="input" type="number" placeholder="Amount" value={amt} onChange={(e) => setAmt(e.target.value)} />
        <select className="input" value={type} onChange={(e) => setType(e.target.value)}>
          <option>Expense</option><option>Income</option>
        </select>
        <select className="input" value={cat} onChange={(e) => setCat(e.target.value)}>
          <option>Food</option><option>Rent</option><option>Travel</option><option>Income</option>
        </select>
        <button type="submit" className="btn btn-primary btn-sm">Add</button>
      </form>
      <select className="input" value={filter} onChange={(e) => setFilter(e.target.value)} style={{ marginBottom: '0.5rem' }}>
        <option>All</option><option>Food</option><option>Rent</option><option>Travel</option><option>Income</option>
      </select>
      <ul className="entry-list">
        {visible.map((t) => <li key={t.id}>{t.desc} ({t.cat}) — {t.type === 'Income' ? '+' : '-'}₹{t.amt}</li>)}
      </ul>
    </div>
  );
}

export function GroceryListApp() {
  const [item, setItem] = useState('');
  const [list, setList] = useState([
    { id: 1, name: 'Milk', bought: false },
    { id: 2, name: 'Apples', bought: true },
  ]);

  const addItem = (e) => {
    e.preventDefault();
    if (!item.trim()) return;
    setList([...list, { id: Date.now(), name: item.trim(), bought: false }]);
    setItem('');
  };

  return (
    <div className="card">
      <h3>Q6: Grocery List</h3>
      <form onSubmit={addItem} className="btn-group" style={{ marginBottom: '0.6rem' }}>
        <input className="input" value={item} onChange={(e) => setItem(e.target.value)} placeholder="Add grocery item" />
        <button type="submit" className="btn btn-primary btn-sm">Add</button>
        <button type="button" className="btn btn-secondary btn-sm" onClick={() => setList([...list].sort((a, b) => a.name.localeCompare(b.name)))}>Sort A-Z</button>
      </form>
      <ul className="entry-list">
        {list.map((g) => (
          <li key={g.id} className="entry-item">
            <span onClick={() => setList(list.map((x) => (x.id === g.id ? { ...x, bought: !x.bought } : x)))} style={{ cursor: 'pointer', textDecoration: g.bought ? 'line-through' : 'none' }}>
              {g.bought ? '✅ ' : '🛒 '} {g.name}
            </span>
            <button className="btn btn-outline btn-sm" onClick={() => setList(list.filter((x) => x.id !== g.id))}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function NotesApp() {
  const [text, setText] = useState('');
  const [tag, setTag] = useState('Study');
  const [notes, setNotes] = useState([{ id: 1, text: 'Revise React Hooks', tag: 'Study' }]);

  const addNote = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    setNotes([{ id: Date.now(), text: text.trim(), tag }, ...notes]);
    setText('');
  };

  return (
    <div className="card">
      <h3>Q7: Notes App</h3>
      <form onSubmit={addNote} className="btn-group" style={{ marginBottom: '0.6rem' }}>
        <input className="input" value={text} onChange={(e) => setText(e.target.value)} placeholder="Write note..." />
        <select className="input" value={tag} onChange={(e) => setTag(e.target.value)}>
          <option>Study</option><option>Personal</option><option>Work</option>
        </select>
        <button type="submit" className="btn btn-primary btn-sm">Save</button>
      </form>
      <ul className="entry-list">
        {notes.map((n) => (
          <li key={n.id} className="entry-item">
            <span><span className="badge">{n.tag}</span> {n.text}</span>
            <button className="btn btn-outline btn-sm" onClick={() => setNotes(notes.filter((x) => x.id !== n.id))}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function UnitConverterApp() {
  const [val, setVal] = useState('10');
  const [type, setType] = useState('m-ft');
  const factors = { 'm-ft': 3.28084, 'kg-lb': 2.20462, 'l-gal': 0.264172 };
  const labels = { 'm-ft': 'Meters → Feet', 'kg-lb': 'Kg → Pounds', 'l-gal': 'Liters → Gallons' };

  return (
    <div className="card">
      <h3>Q8: Unit Converter</h3>
      <input className="input" type="number" value={val} onChange={(e) => setVal(e.target.value)} style={{ marginBottom: '0.5rem' }} />
      <select className="input" value={type} onChange={(e) => setType(e.target.value)} style={{ marginBottom: '0.5rem' }}>
        {Object.keys(labels).map((k) => <option key={k} value={k}>{labels[k]}</option>)}
      </select>
      <p>Result: <strong>{(Number(val) * factors[type]).toFixed(2)}</strong></p>
    </div>
  );
}

export function PasswordGeneratorApp() {
  const [len, setLen] = useState(10);
  const [useNum, setUseNum] = useState(true);
  const [useSym, setUseSym] = useState(true);
  const [pw, setPw] = useState('');

  const generate = () => {
    let chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if (useNum) chars += '0123456789';
    if (useSym) chars += '!@#$%^&*';
    let out = '';
    for (let i = 0; i < len; i++) out += chars[Math.floor(Math.random() * chars.length)];
    setPw(out);
  };

  return (
    <div className="card">
      <h3>Q9: Password Generator</h3>
      <label>Length: {len}</label>
      <input type="range" min="6" max="20" value={len} onChange={(e) => setLen(Number(e.target.value))} style={{ width: '100%' }} />
      <div className="btn-group" style={{ margin: '0.5rem 0' }}>
        <label><input type="checkbox" checked={useNum} onChange={(e) => setUseNum(e.target.checked)} /> Numbers</label>
        <label><input type="checkbox" checked={useSym} onChange={(e) => setUseSym(e.target.checked)} /> Symbols</label>
      </div>
      <button className="btn btn-primary btn-sm" onClick={generate}>Generate</button>
      {pw && <p style={{ marginTop: '0.5rem', wordBreak: 'break-all' }}><code>{pw}</code></p>}
    </div>
  );
}

export function QuizApp() {
  const questions = [
    { q: 'Which hook manages state in React?', opts: ['useState', 'useRef', 'useMemo'], ans: 'useState' },
    { q: 'Which hook handles side effects?', opts: ['useContext', 'useEffect', 'useId'], ans: 'useEffect' },
  ];
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const pick = (opt) => {
    if (opt === questions[idx].ans) setScore((s) => s + 1);
    if (idx + 1 < questions.length) setIdx(idx + 1);
    else setDone(true);
  };

  return (
    <div className="card">
      <h3>Q10: Quiz App</h3>
      {done ? (
        <div>
          <p>Final Score: <strong>{score} / {questions.length}</strong></p>
          <button className="btn btn-outline btn-sm" onClick={() => { setIdx(0); setScore(0); setDone(false); }}>Restart</button>
        </div>
      ) : (
        <div>
          <p className="card-desc"><strong>Q{idx + 1}:</strong> {questions[idx].q}</p>
          <div className="btn-group">
            {questions[idx].opts.map((o) => (
              <button key={o} className="btn btn-secondary btn-sm" onClick={() => pick(o)}>{o}</button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
