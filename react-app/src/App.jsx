import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import ExamTasks from './pages/ExamTasks';
import Exp6Basics from './pages/Exp6Basics';
import Exp7Apps from './pages/Exp7Apps';
import Users from './pages/Users';
import Contact from './pages/Contact';
import About from './pages/About';

function App() {
  return (
    <div className="app-shell">
      <Navbar brand="WP Lab SPA" />
      <main className="container main-area">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/exam" element={<ExamTasks />} />
          <Route path="/exp6" element={<Exp6Basics />} />
          <Route path="/exp7" element={<Exp7Apps />} />
          <Route path="/users" element={<Users />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>
      <Footer text="Web Programming Lab • React Bundle" />
    </div>
  );
}

export default App;
