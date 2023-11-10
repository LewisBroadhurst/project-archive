import React from 'react';
import './App.css';
import HeaderIntroduction from './components/HeaderIntroduction';
import CalculationOverview from './components/CalculationComponent/CalculationOverview';
import CTAOverview from './components/CallToAction/CTAOverview';

function App() {

  return <main className='bg-orange-600 p-32'>
    <section className='max-w-[1000px] mx-auto flex flex-col gap-96'>
      <section className='flex flex-col gap-32'>
        <HeaderIntroduction />
      
        <CalculationOverview />
      </section>
      

      <CTAOverview />
    </section>
  </main>
}

export default App;
