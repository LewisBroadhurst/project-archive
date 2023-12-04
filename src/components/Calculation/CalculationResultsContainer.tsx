import CalculationChart from './CalculationChart'
import { FlowInputObject } from './CalculationOverview'

export default function CalculationContainer({ flowValue, handleSetShowCalculation }: { flowValue: FlowInputObject, handleSetShowCalculation: () => void }) {

    const { flowValueInput, flowPnlGain, dailyFlowPnlGain } = flowValue

    return <section className={`flex flex-col gap-6 mx-auto`}>
        <section className='flex flex-row'>

            <CalculationChart handleSetShowCalculation={handleSetShowCalculation}/>

            <section className='flex flex-col text-xl w-[500px] p-10'>
                {/* USD gains */}
                <section className='flex flex-col gap-4'>
                    <p>Our data shows we can get a 20$/M uplift on typical flows.</p>
                    <p>With your monthly flow of ${flowValueInput} Billion we could bring in an extra ${flowPnlGain} every month.</p>

                    <p>By the way, today you've potentially missed out on ${dailyFlowPnlGain}.</p>
                </section>

                {/* Fun Fact */}
                <section className='flex flex-col gap-4'>
                    <p>With an extra ${flowPnlGain} per month, what would you do?</p>
                    <p>p.s. That's equivalent to 2 Lamborghini Urus Performantes.</p>
                </section>
            </section>
            
        </section>

    </section>
}