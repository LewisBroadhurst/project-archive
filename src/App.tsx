import CalculationOverview from './Calculation/CalculationOverview'
import CTAOverview from './CallToAction/CTAOverview'
import './index.css'
import HeaderIntroduction from './Introduction/HeaderIntroduction'

function App() {

  return <main className='bg-slate-800 text-orange-500'>
    <section className='mx-auto flex flex-col xl:max-w-[1000px]'>
      <HeaderIntroduction />

      <CalculationOverview />

      <CTAOverview />
    </section>
  
  </main>
}

export default App
