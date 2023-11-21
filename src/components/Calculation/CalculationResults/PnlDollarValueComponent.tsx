import React from 'react'
import { useCalculationFromInput, useShowCalculationSummary } from '../hooks'

export default function PnlDollarValueComponent() {

    const { toggleShowCalculationSummary } = useShowCalculationSummary()
    const { flowPnlGain, flowValueInput, dailyFlowPnlGain } = useCalculationFromInput(toggleShowCalculationSummary)

    return <section className='flex flex-col gap-4 text-3xl border w-[500px] p-10'>
        <p>Our data shows we can get a 20$/M uplift on typical flows.</p>
        <p>With your monthly flow of ${flowValueInput} Billion we could bring in an extra ${flowPnlGain} every month.</p>

        <p>By the way, today you've potentially missed out on ${dailyFlowPnlGain}.</p>
    </section>
}