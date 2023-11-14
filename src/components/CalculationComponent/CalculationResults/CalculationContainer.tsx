import React from 'react'

export default function CalculationContainer({ className, toggleShowCalculationSummary }: { className: string, toggleShowCalculationSummary: any }) {

    return <section className={`flex flex-col justify-center ${className}`}>
        <span>Hello World</span>

        <button
            type='button'
            onClick={toggleShowCalculationSummary}
        >
            Reset Calculation
        </button>
    </section>
}