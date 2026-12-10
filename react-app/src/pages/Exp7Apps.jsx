import React from 'react';
import {
  CounterExample,
  TodoExample,
  TempConverterExample,
  CalculatorApp,
  TipCalculatorApp,
  StopwatchApp,
} from '../practice/Exp7Batch1';
import {
  WeatherApp,
  ExpenseTrackerApp,
  GroceryListApp,
  NotesApp,
  UnitConverterApp,
  PasswordGeneratorApp,
  QuizApp,
} from '../practice/Exp7Batch2';

function Exp7Apps() {
  return (
    <section className="page">
      <h2 className="section-title">Experiment 07: Examples (Counter, Todo, Temp) &amp; 10 Practice Apps</h2>
      <div className="grid">
        <CounterExample />
        <TodoExample />
        <TempConverterExample />
        <CalculatorApp />
        <TipCalculatorApp />
        <StopwatchApp />
        <WeatherApp />
        <ExpenseTrackerApp />
        <GroceryListApp />
        <NotesApp />
        <UnitConverterApp />
        <PasswordGeneratorApp />
        <QuizApp />
      </div>
    </section>
  );
}

export default Exp7Apps;
