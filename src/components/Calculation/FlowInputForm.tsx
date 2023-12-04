
import { FlowInputObject } from './CalculationOverview'

export default function FlowInputForm({ flowValue, handleSetShowCalculation, handleFlowValueInputChange }: { flowValue: FlowInputObject, handleSetShowCalculation: () => void, handleFlowValueInputChange: (event: any) => void }) {

    const { flowValueInput } = flowValue

    return <form className={`flex flex-col items-start text-white`} onSubmit={handleSetShowCalculation}>
        <label className='text-sm opacity-60'>Average monthly USD flow in billions</label>

        <div className='flex flex-row items-center border-4 rounded-md text-slate-500 bg-slate-100'>
            <input
                required
                type='number'
                min={1}
                minLength={1}
                className='w-24 p-2 bg-slate-100 md:p-4 md:text-xl md:max-w-[200px] focus:outline-none'
                value={flowValueInput ? flowValueInput : ''}
                placeholder='100'
                onChange={handleFlowValueInputChange}
            />

            <span className='text-sm p-4 font-bold whitespace-nowrap md:text-xl hover:cursor-default'>Billion USD/Month</span>

            <button
                disabled={!flowValueInput}
                type='submit'
                className={`text-sm p-4 font-bold transition-all duration-300 border-l-4 whitespace-nowrap md:text-xl hover:bg-orange-200 hover:border-orange-200}`}
            >
                Calculate 💸
            </button>
        </div>
    </form>
};
