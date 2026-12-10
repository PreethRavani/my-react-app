import React from 'react';
import DataList from '../components/DataList';

function Users() {
  return (
    <section className="page">
      <h2 className="section-title">Fetching & Rendering Server Data</h2>
      <p className="page-desc">
        Demonstrates <code>useEffect()</code> + <code>fetch()</code> with loading state, search filtering, and offline fallback.
      </p>
      <DataList />
    </section>
  );
}

export default Users;
