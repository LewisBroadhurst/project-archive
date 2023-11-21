
import { FlowInputObject } from './CalculationOverview'

export default function FlowInputForm({ flowValue, handleSetShowCalculation, handleFlowValueInputChange }: { flowValue: FlowInputObject, handleSetShowCalculation: () => void, handleFlowValueInputChange: (event: any) => void }) {

    const { dailyFlowPnlGain, flowPnlGain, flowValueInput } = flowValue

    return <form className={`flex flex-col items-start text-white`} onSubmit={handleSetShowCalculation}>
        <label>Average monthly USD flow in billions</label>

        <div className='flex flex-row items-center border-4 rounded-md text-slate-500 bg-white'>
            <input
                required
                type='number'
                min={1}
                minLength={1}
                className='xl:p-6 xl:text-2xl xl:max-w-[200px] focus:outline-none'
                value={flowValueInput ? flowValueInput : ''}
                placeholder='100'
                onChange={handleFlowValueInputChange}
            />
            <span className=' font-bold xl:p-6 xl:text-2xl hover:cursor-default'>Billion USD / Month</span>

            <button
                disabled={!flowValueInput}
                type='submit'
                className={`font-bold transition-all duration-300 border-l-4 xl:p-6 xl:text-2xl hover:bg-orange-200 hover:border-orange-200}`}
            >
                Calculate 💸
            </button>
        </div>
    </form>
};
