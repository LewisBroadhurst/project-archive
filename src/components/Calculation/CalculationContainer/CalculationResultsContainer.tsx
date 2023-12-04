import CalculationChart from './CalculationChart'
import { FlowInputObject } from '../PreCalculation/CalculationOverview'

export default function CalculationContainer({ flowValue, handleSetShowCalculation }: { flowValue: FlowInputObject, handleSetShowCalculation: () => void }) {

    const { flowValueInput, flowPnlGain, dailyFlowPnlGain } = flowValue

    return <section className='flex flex-row items-center justify-center gap-20'>

        <CalculationChart handleSetShowCalculation={handleSetShowCalculation}/>

        {/* USD gains */}
        <section className='flex flex-col justify-start items-start gap-8 text-xl w-[500px]'>

            <h1 className='text-3xl text-center border-b-2 pb-1'>Breaking down the numbers...</h1>

            <p className='text-2xl'>
                <span className='opacity-60'>Our data shows we can get a </span>
                <span className='text-opacity-100 font-bold'>20$/M uplift on typical flow. </span>
                <span className='opacity-60'>With your monthly flow of ${flowValueInput} Billion we could bring in an </span>
                <span className='text-white font-bold'>extra ${flowPnlGain} every month*.</span>
            </p>

            <section className='flex flex-col gap-1 text-2xl'>
                <p>What impact would that have on your business?</p>
                <p className='text-sm opacity-40'>Pssst. By the way, today you've potentially missed out on ${dailyFlowPnlGain}.</p>
            </section>

            <section className='flex flex-row gap-10'>
                <button
                    type='button'
                    className='bg-white text-orange-600 font-bold p-4 rounded-lg border-2 border-slate-300 hover:bg-orange-100'
                >
                    Contact Us
                </button>

                <button 
                    type='button'
                    className='text-white opacity-30'
                    onClick={handleSetShowCalculation}
                >
                    Reset
                </button>
            </section>
            
                
        </section>
        
    </section>
}