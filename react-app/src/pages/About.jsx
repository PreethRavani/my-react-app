import React from 'react';
import Card from '../components/Card';

function About() {
  return (
    <section className="page">
      <h2 className="section-title">About This SPA</h2>
      <div className="grid">
        <Card
          badge="Unit 3"
          title="React Router"
          description="Uses BrowserRouter, Routes, Route, and NavLink for seamless Single Page Application navigation."
        />
        <Card
          badge="Modular"
          title="Reusable Components"
          description="Navbar, Footer, Card, CounterBox, DataList, ContactForm, and Modal are independent and reusable."
        />
      </div>
    </section>
  );
}

export default About;
