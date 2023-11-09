import React from 'react';
import './App.css';
import HeaderIntroduction from './components/HeaderIntroduction';
import FlowInput from './components/CalculationComponent/FlowInput';
import CalculationOverview from './components/CalculationComponent/CalculationOverview';
import CTAOverview from './components/CallToAction/CTAOverview';

function App() {

  return <main className='bg-orange-600 p-44'>
    <section className='max-w-[1000px] mx-auto flex flex-col gap-32'>
      <HeaderIntroduction />
      
      <CalculationOverview />

      <CTAOverview />
    </section>
  </main>
}

export default App;
