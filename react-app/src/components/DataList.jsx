import React, { useState, useEffect } from 'react';
import Card from './Card';

const FALLBACK_USERS = [
  { id: 1, name: 'Aarav Sharma', email: 'aarav@college.edu', role: 'Frontend' },
  { id: 2, name: 'Diya Patel', email: 'diya@college.edu', role: 'Backend' },
  { id: 3, name: 'Rohan Verma', email: 'rohan@college.edu', role: 'Database' },
];

function DataList({ apiUrl = 'https://jsonplaceholder.typicode.com/users?_limit=6' }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');

  useEffect(() => {
    let active = true;

    async function loadData() {
      try {
        setLoading(true);
        const res = await fetch(apiUrl);
        if (!res.ok) throw new Error('Failed to fetch data');
        const data = await res.json();
        if (active) {
          setItems(data);
          setError('');
        }
      } catch (err) {
        if (active) {
          // Offline fallback so component still renders cleanly during offline practicals
          setItems(FALLBACK_USERS);
          setError('Offline / API unreachable — showing local fallback data.');
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadData();
    return () => {
      active = false;
    };
  }, [apiUrl]);

  const filtered = items.filter((item) =>
    (item.name || item.title || '').toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <p className="status-msg">Loading data from server...</p>;

  return (
    <div>
      {error && <div className="alert alert-warn">{error}</div>}

      <div className="toolbar">
        <input
          type="text"
          className="input"
          placeholder="Search by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="grid">
        {filtered.map((item) => (
          <Card
            key={item.id}
            badge={`ID #${item.id}`}
            title={item.name || item.title}
            subtitle={item.email || item.role}
            description={item.company?.name || item.phone || 'Fetched record'}
          />
        ))}
      </div>
    </div>
  );
}

export default DataList;
