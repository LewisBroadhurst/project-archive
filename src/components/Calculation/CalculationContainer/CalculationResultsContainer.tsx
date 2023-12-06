import CalculationChart from './CalculationChart'
import { FlowInputObject } from '../CalculationOverview'
import FunFactContainer from './FunFactContainer'

export default function CalculationContainer({ flowValue, handleSetShowCalculation }: { flowValue: FlowInputObject, handleSetShowCalculation: () => void }) {

    const { flowValueInput, flowPnlGain, dailyFlowPnlGain } = flowValue

    return <section className='flex flex-col lg:flex-row-reverse items-center justify-center gap-10 lg:gap-20'>

        <FunFactContainer flowValue={flowValue} />

        {/* USD gains */}
        <section className='flex flex-col justify-start items-start gap-4 w-[330px] sm:w-[500px] sm:gap-8'>

            <h1 className='text-xl sm:text-3xl sm:text-center border-b-2 pb-1'>Breaking down the numbers...</h1>

            <p className='text-md sm:text-2xl'>
                <span className='opacity-60'>Our data shows we can get a </span>
                <span className='text-opacity-100 font-bold'>20$/M uplift on typical flow. </span>
                <span className='opacity-60'>With your monthly flow of ${flowValueInput.toLocaleString()} Billion we could bring in an </span>
                <span className='text-white font-bold'>extra ${flowPnlGain.toLocaleString()} every month*.</span>
            </p>

            <section className='flex flex-col gap-1 text-md sm:text-2xl'>
                <p>What impact would that have on your business?</p>
                <p className='text-sm opacity-40'>Pssst. By the way, today you've potentially missed out on ${dailyFlowPnlGain.toLocaleString()}.</p>
            </section>

            <section className='flex flex-row gap-10 scroll-smooth'>
                <a
                    href='#contact-mahi'
                    type='button'
                    className='text-orange-600 font-bold border-2 rounded-md text-md sm:text-xl
                        bg-slate-100 p-2 px-4 sm:p-3 sm:px-6 border-slate-300 hover:bg-orange-200 hover:border-orange-200'
                >
                    Learn More
                </a>

                <button 
                    type='button'
                    className='text-white opacity-30 hover:opacity-60'
                    onClick={handleSetShowCalculation}
                >
                    Reset
                </button>
            </section>
            
                
        </section>
        
    </section>
}