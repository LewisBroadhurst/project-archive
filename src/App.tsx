import React from 'react';
import './App.css';
import HeaderIntroduction from './components/Introduction/HeaderIntroduction';
import CalculationOverview from './components/CalculationComponent/CalculationOverview';
import CTAOverview from './components/CallToAction/CTAOverview';

function App() {

  return <main className='bg-orange-600'>
    <section className='mx-auto flex flex-col xl:max-w-[1000px]'>
      <HeaderIntroduction />
      
      <CalculationOverview />
      
      <CTAOverview />
    </section>
  </main>
}

export default App;
