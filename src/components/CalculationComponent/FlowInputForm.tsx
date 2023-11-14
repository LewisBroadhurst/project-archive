
import React, { useState } from 'react'
import { useCalculationFromInput, useShowCalculationSummary } from './hooks'

export default function FlowInputForm({ toggleShowCalculationSummary }: any) {

    const { flowValueInput, handleFlowValueInputChange, handleCalculateFlowClick } = useCalculationFromInput(toggleShowCalculationSummary)
    // const { showCalculationSummary, toggleShowCalculationSummary } = useShowCalculationSummary()

    console.log('rendering FlowInputForm')
    
    return <form className={`flex flex-col items-start text-white`} onSubmit={handleCalculateFlowClick}>
        <label>Average monthly USD flow in billions</label>

        <div className='flex flex-row items-center border-4 rounded-md text-slate-500 bg-white'>
            <input
                type='number'
                className='p-6 text-2xl max-w-[200px] focus:outline-none'
                value={flowValueInput > 0 ? flowValueInput : ''}
                placeholder='e.g. 100'
                onChange={handleFlowValueInputChange}
            />
            <span className='text-2xl font-bold p-6 hover:cursor-default'>Billion USD / Month</span>

            <button
                type='submit'
                className='p-6 text-2xl font-bold transition-all duration-300 border-l-4 hover:bg-orange-200 hover:border-orange-200'
            >
                Calculate 💸
            </button>
        </div>
    </form>
};
