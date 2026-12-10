import React, { useState } from 'react';
import Card from '../components/Card';
import CounterBox from '../components/CounterBox';
import Modal from '../components/Modal';

function Home() {
  const [selectedFeature, setSelectedFeature] = useState(null);

  const features = [
    {
      id: 1,
      badge: 'Components',
      title: 'Reusable Card Component',
      subtitle: 'Props & JSX',
      description: 'Pass title, subtitle, description, and click handlers via props.',
    },
    {
      id: 2,
      badge: 'Routing',
      title: 'React Router SPA',
      subtitle: 'BrowserRouter & Routes',
      description: 'Navigate between Home, Fetch Data, Form & State, and About without page reload.',
    },
    {
      id: 3,
      badge: 'State & Forms',
      title: 'Controlled Inputs',
      subtitle: 'useState() & Events',
      description: 'Manage form inputs, validation, and dynamic lists cleanly.',
    },
  ];

  return (
    <section className="page">
      <div className="hero">
        <h1>Welcome to WP Practical Starter</h1>
        <p>Modular React components assembled into a Single Page Application (SPA).</p>
      </div>

      <h2 className="section-title">Featured Components</h2>
      <div className="grid">
        {features.map((item) => (
          <Card
            key={item.id}
            badge={item.badge}
            title={item.title}
            subtitle={item.subtitle}
            description={item.description}
            buttonText="Inspect"
            onAction={() => setSelectedFeature(item)}
          />
        ))}
      </div>

      <div style={{ marginTop: '1.5rem' }}>
        <CounterBox title="State Management Demo (useState)" initial={0} />
      </div>

      <Modal
        isOpen={!!selectedFeature}
        title={selectedFeature?.title}
        onClose={() => setSelectedFeature(null)}
      >
        <p>{selectedFeature?.description}</p>
      </Modal>
    </section>
  );
}

export default Home;
