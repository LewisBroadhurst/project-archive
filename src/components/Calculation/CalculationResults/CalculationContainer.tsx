import React from 'react'
import PnlDollarValueComponent from './PnlDollarValueComponent'
import FunFactComponent from './FunFactComponent'

export default function CalculationContainer({ className, toggleShowCalculationSummary }: { className?: string, toggleShowCalculationSummary: any }) {

    return <section className={`flex flex-col gap-6 mx-auto ${className}`}>
        <section className='flex flex-row'>
            <PnlDollarValueComponent />
            <FunFactComponent />
        </section>

        <button
            type='button'
            onClick={toggleShowCalculationSummary}
        >
            Reset Calculation
        </button>
    </section>
}