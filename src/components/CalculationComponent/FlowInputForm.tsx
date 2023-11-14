
import React, { useState } from 'react'

type FlowInputProps = {
    setShowCalculationResults: React.Dispatch<React.SetStateAction<boolean>>
}

type FlowInputObject = {
    flowValueInput: number
    flowValueInputInMillions: number
}

export default function FlowInputForm({ setShowCalculationResults }: FlowInputProps) {

    const [isEntrance, setIsEntrance] = useState<boolean>(true)

    const [flowValue, setFlowValue] = useState<FlowInputObject>({
        flowValueInput: 0,
        flowValueInputInMillions: 0
    })

    const {
        flowValueInput,
        flowValueInputInMillions
    } = flowValue

    const handleFormSubmit = (event: any) => {
        event.preventDefault()
        
        const flowValueInMillions = flowValueInput * 1_000_000_000_000
        setFlowValue({...flowValue, flowValueInputInMillions: flowValueInMillions})

        console.log(flowValue)
        
        setIsEntrance(false)
        // setShowCalculationResults(true)
    }

  
    return <form className={`flex flex-col items-start text-white ${isEntrance ? '' : 'calculation-exit'}`} onSubmit={handleFormSubmit}>
        <label>Average monthly USD flow in billions</label>

        <div className='flex flex-row items-center border-4 rounded-md text-slate-500 bg-white'>
            <input
                type='number'
                className='p-6 text-2xl max-w-[200px] focus:outline-none'
                value={flowValueInput > 0 ? flowValueInput : ''}
                placeholder='e.g. 100'
                onChange={(event) => setFlowValue({...flowValue, flowValueInput: Number(event.target.value)})}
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
