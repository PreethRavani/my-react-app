import React from 'react';
import ContactForm from '../components/ContactForm';

function Contact() {
  return (
    <section className="page">
      <h2 className="section-title">Forms & State Management</h2>
      <p className="page-desc">
        Demonstrates controlled form inputs, validation, and updating list state in React.
      </p>
      <ContactForm />
    </section>
  );
}

export default Contact;
