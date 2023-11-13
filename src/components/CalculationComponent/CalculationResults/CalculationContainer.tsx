import React from 'react'

type CalculationContainerProps = {
    showCalculationResults: boolean
    setShowCalculationResults: React.Dispatch<React.SetStateAction<boolean>>
}

export default function CalculationContainer({ showCalculationResults, setShowCalculationResults}: CalculationContainerProps) {

    return <section className={`flex flex-col justify-center snap-center ${showCalculationResults ? '' : 'hidden'}`}>
        <span>Hello World</span>

        <button
            type='button'
            onClick={() => setShowCalculationResults(false)}
        >
            Reset Calculation
        </button>
    </section>
}