import { FlowInputObject } from "../CalculationOverview";

function FunFactValuesContainer({children}: {children: React.ReactNode}) {
    return <section className="flex flex-col gap-1 text-3xl">
        {children}
    </section>
}

function FunFactLabel({children}: {children: React.ReactNode}) {
    return <span className="opacity-75">{children}</span>
}

export default function FunFactContainer({flowValue}: {flowValue: FlowInputObject}) {

    const { flowValueInput, flowPnlGain } = flowValue

    function renderMonthlyValueAdd() {
        if (flowValueInput < 10) {
            return <>
                <FunFactValuesContainer>
                    <span>Hublot</span>
                    <span>Rolex</span>
                    <span>Patek Phillipe</span>
                </FunFactValuesContainer>

                <FunFactLabel>The choice is yours.</FunFactLabel>
            </>
        }

        if (flowValueInput < 50) {
            return <>
                <FunFactValuesContainer>
                    <span>Porsche</span>
                    <span>Aston Martin</span>
                    <span>Lamborghini</span>
                </FunFactValuesContainer>

                <FunFactLabel>Give us a ride?</FunFactLabel>
            </>
        }

        return <>
            <FunFactValuesContainer>
                <span>Fine Art</span>
                <span>Vintage Wine Collection</span>
                <span>Historic Real Estate</span>
            </FunFactValuesContainer>

            <FunFactLabel>So cultured.</FunFactLabel>
        </>
    }

    function renderYearlyValueAdd() {
        if (flowValueInput < 10) {
            return <>
                <FunFactValuesContainer>
                    <span>Porsche</span>
                    <span>Aston Martin</span>
                    <span>Lamborghini</span>
                </FunFactValuesContainer>

                <FunFactLabel>Give us a ride?</FunFactLabel>
            </>
        }

        if (flowValueInput < 50) {
            return <>
                <FunFactValuesContainer>
                    <span>Fine Art</span>
                    <span>Vintage Wine Collection</span>
                    <span>Historic Real Estate</span>
                </FunFactValuesContainer>

                <FunFactLabel>So cultured.</FunFactLabel>
            </>
        }

        return <>
            <FunFactValuesContainer>
                <span>Private Jet</span>
                <span>NY Penthouse</span>
                <span>Carribean Island</span>
            </FunFactValuesContainer>

            <FunFactLabel>By the way, we're free next week...</FunFactLabel>
        </>
    }

    return <section className="border rounded-md flex flex-row w-full lg:w-[400px] lg:flex-col">
        <section className="p-6 hidden md:flex flex-col gap-6 border-r flex-1 lg:border-b">
            <section className="border-b pb-1 opacity-75 flex flex-row justify-between">
                <h2>Monthly Value Add</h2>
                <h2>${flowPnlGain.toLocaleString()}</h2>
            </section>

            {renderMonthlyValueAdd()}
        </section>

        <section className="p-6 flex flex-col gap-6 flex-1">
            <section className="border-b pb-1 opacity-75 flex flex-row justify-between">
                <h2>Yearly Value Add</h2>
                <h2>${(flowPnlGain * 12).toLocaleString()}</h2>
            </section>

            {renderYearlyValueAdd()}
        </section>
    </section>
}