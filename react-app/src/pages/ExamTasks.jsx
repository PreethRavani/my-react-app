import React, { useState, useEffect } from 'react';

function ExamTasks() {
  // 1. Positive / Negative / Zero Checker
  const [num, setNum] = useState('');
  const getNumberType = () => {
    if (num === '') return 'Enter a number';
    const val = Number(num);
    if (val > 0) return 'Positive';
    if (val < 0) return 'Negative';
    return 'Zero';
  };

  // 2. Login Page State
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginMsg, setLoginMsg] = useState('');
  const handleLogin = (e) => {
    e.preventDefault();
    if (!username.trim() || password.length < 4) {
      setLoginMsg('Enter username and password (min 4 chars).');
      return;
    }
    setLoginMsg(`Welcome, ${username}! Login successful.`);
  };

  // 3. Counter with Start / Pause ("beechme rukao") / Reset
  const [count, setCount] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) return;
    const id = setInterval(() => {
      setCount((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(id);
  }, [isRunning]);

  // 4. Dropdown & Display Selected Option
  const [selectedCourse, setSelectedCourse] = useState('React.js');

  return (
    <section className="page">
      <h2 className="section-title">Practical Exam React Tasks</h2>
      <div className="grid">
        {/* 1. Positive / Negative */}
        <div className="card">
          <h3 className="card-title">1. Positive / Negative Checker</h3>
          <input
            className="input"
            type="number"
            placeholder="Enter a number"
            value={num}
            onChange={(e) => setNum(e.target.value)}
          />
          <p className="card-desc" style={{ marginTop: '0.75rem' }}>
            Result: <strong>{getNumberType()}</strong>
          </p>
        </div>

        {/* 2. Login Page */}
        <form className="card" onSubmit={handleLogin}>
          <h3 className="card-title">2. Login Page</h3>
          <div className="form-group">
            <input
              className="input"
              type="text"
              placeholder="Username / Email"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>
          <div className="form-group">
            <input
              className="input"
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <button type="submit" className="btn btn-primary">Login</button>
          {loginMsg && <p className="card-desc" style={{ marginTop: '0.6rem' }}>{loginMsg}</p>}
        </form>

        {/* 3. Counter with Pause */}
        <div className="card">
          <h3 className="card-title">3. Start / Pause Counter</h3>
          <p style={{ fontSize: '2rem', fontWeight: 700, margin: '0.5rem 0' }}>{count}</p>
          <div className="btn-group">
            <button className="btn btn-primary" onClick={() => setIsRunning(true)}>
              Start
            </button>
            <button className="btn btn-secondary" onClick={() => setIsRunning(false)}>
              Pause
            </button>
            <button
              className="btn btn-outline"
              onClick={() => {
                setIsRunning(false);
                setCount(0);
              }}
            >
              Reset
            </button>
          </div>
        </div>

        {/* 4. Dropdown */}
        <div className="card">
          <h3 className="card-title">4. Dropdown Selection</h3>
          <select
            className="input"
            value={selectedCourse}
            onChange={(e) => setSelectedCourse(e.target.value)}
          >
            <option value="React.js">React.js</option>
            <option value="Node.js">Node.js</option>
            <option value="MongoDB">MongoDB</option>
            <option value="HTML & CSS">HTML &amp; CSS</option>
          </select>
          <p className="card-desc" style={{ marginTop: '0.75rem' }}>
            Selected Option: <strong>{selectedCourse}</strong>
          </p>
        </div>
      </div>
    </section>
  );
}

export default ExamTasks;
