import React from 'react';
import './App.css';
import HeaderIntroduction from './components/Introduction/HeaderIntroduction';
import CalculationOverview from './components/CalculationComponent/CalculationOverview';
import CTAOverview from './components/CallToAction/CTAOverview';

function App() {

  return <main className='bg-orange-600'>
    <section className='max-w-[1000px] mx-auto flex flex-col'>
      <HeaderIntroduction />
      
      <CalculationOverview />
      
      <CTAOverview />
    </section>
  </main>
}

export default App;
