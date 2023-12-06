import { FlowInputObject } from "../CalculationOverview";

export default function FunFactContainer({flowValue}: {flowValue: FlowInputObject}) {

    const { flowValueInput, dailyFlowPnlGain, flowPnlGain } = flowValue

    return <section className="border rounded-md flex flex-row w-full lg:w-[400px] lg:flex-col">
        <section className="p-6 hidden md:flex flex-col gap-6 border-r flex-1 lg:border-b">
            <section className="border-b pb-1 opacity-75 flex flex-row justify-between">
                <h2>Monthly Value Add</h2>
                <h2>${flowPnlGain.toLocaleString()}</h2>
            </section>

            <section className="flex flex-col gap-1 text-3xl lg:text-4xl">
                <span>Hublot</span>
                <span>Rolex</span>
                <span>Patek Phillipe</span>
            </section>

            <span className="opacity-75">The choice is yours.</span>
        </section>

        <section className="p-6 flex flex-col gap-6 flex-1">
            <section className="border-b pb-1 opacity-75 flex flex-row justify-between">
                <h2>Yearly Value Add</h2>
                <h2>${(flowPnlGain * 12).toLocaleString()}</h2>
            </section>

            <section className="flex flex-col gap-1 text-3xl lg:text-4xl">
                <span>Porsche</span>
                <span>Aston Martin</span>
                <span>Lamborghini</span>
            </section>

            <span className="opacity-75">Give us a ride?</span>
        </section>
    </section>
}