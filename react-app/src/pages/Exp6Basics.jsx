import React, { useState, useEffect } from 'react';

function Exp6Basics() {
  // Q2: Live Date & Time
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  // Q3: Greeting from user input
  const [guestName, setGuestName] = useState('');

  // Q4: Favorite foods list
  const foods = ['Pizza', 'Biryani', 'Pasta', 'Dosa', 'Ice Cream'];

  // Q5: Button Clicked message
  const [clicked, setClicked] = useState(false);

  return (
    <section className="page">
      <h2 className="section-title">Experiment 06: React Basics (All 5 Practice Qs)</h2>
      <div className="grid">
        <div className="card">
          <h3>Q1: Display Name</h3>
          <p className="card-desc">Hello, my name is <strong>Student Name</strong>!</p>
        </div>

        <div className="card">
          <h3>Q2: Current Date &amp; Time</h3>
          <p className="card-desc">
            <strong>{now.toLocaleDateString()}</strong> — {now.toLocaleTimeString()}
          </p>
        </div>

        <div className="card">
          <h3>Q3: Dynamic Greeting</h3>
          <input
            className="input"
            type="text"
            placeholder="Enter your name"
            value={guestName}
            onChange={(e) => setGuestName(e.target.value)}
          />
          <p className="card-desc" style={{ marginTop: '0.6rem' }}>
            {guestName ? `Welcome, ${guestName}!` : 'Type your name above.'}
          </p>
        </div>

        <div className="card">
          <h3>Q4: Favorite Foods</h3>
          <ul style={{ paddingLeft: '1.2rem' }}>
            {foods.map((food, idx) => (
              <li key={idx}>{food}</li>
            ))}
          </ul>
        </div>

        <div className="card">
          <h3>Q5: Button Click Message</h3>
          <button className="btn btn-primary" onClick={() => setClicked(true)}>
            Click Me
          </button>
          {clicked && <p className="card-desc" style={{ marginTop: '0.6rem' }}><strong>Button Clicked!</strong></p>}
        </div>
      </div>
    </section>
  );
}

export default Exp6Basics;
