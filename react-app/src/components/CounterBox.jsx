import React, { useState } from 'react';

function CounterBox({ title = 'Interactive State Counter', initial = 0 }) {
  const [count, setCount] = useState(initial);

  return (
    <div className="card">
      <h3 className="card-title">{title}</h3>
      <p className="card-desc">
        Current Value: <strong>{count}</strong>
      </p>
      <div className="btn-group">
        <button className="btn btn-primary" onClick={() => setCount(count + 1)}>
          + Increment
        </button>
        <button className="btn btn-secondary" onClick={() => setCount(count - 1)}>
          - Decrement
        </button>
        <button className="btn btn-outline" onClick={() => setCount(initial)}>
          Reset
        </button>
      </div>
    </div>
  );
}

export default CounterBox;
