import React from 'react';
import './App.css';
import HeaderIntroduction from './components/HeaderIntroduction';
import FlowInput from './components/CalculationComponent/FlowInput';
import CalculationOverview from './components/CalculationComponent/CalculationOverview';

function App() {

  return <main className='bg-orange-600 p-20'>
    <section className='w-3/4 flex flex-col gap-32'>
      <HeaderIntroduction />
      
      <CalculationOverview />
    </section>
  </main>
}

export default App;
