import { useCalculationFromInput, useShowCalculationSummary } from "../hooks"

export default function FunFactComponent() {

    const { toggleShowCalculationSummary } = useShowCalculationSummary()
    const { flowPnlGain, flowValueInput } = useCalculationFromInput(toggleShowCalculationSummary)

    return <section className='flex flex-col gap-4 text-3xl border w-[500px] p-10'>
        <p>With an extra ${flowPnlGain} per month, what would you do?</p>
        <p>p.s. That's equivalent to 2 Lamborghini Urus Performantes.</p>
    </section>
}