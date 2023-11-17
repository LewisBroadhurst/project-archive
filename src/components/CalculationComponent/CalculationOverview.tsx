import React, { useState } from "react";
import FlowInput from "./FlowInputForm";
import CalculationContainer from "./CalculationResults/CalculationContainer";
import { useCalculationFromInput, useShowCalculationSummary } from "./hooks";
import { CSSTransition, SwitchTransition } from "react-transition-group";

export default function CalculationOverview () {

    const [showCalculationSummary, setShowCalculationSummary] = useState<boolean>(false)
    const toggleShowCalculationSummary = () => setShowCalculationSummary(!showCalculationSummary)

    const { flowPnlGain } = useCalculationFromInput(toggleShowCalculationSummary)
    // const { showCalculationSummary, toggleShowCalculationSummary } = useShowCalculationSummary()

    console.log(flowPnlGain)

    return <section className='flex flex-col justify-center snap-center h-screen text-white'>

        <SwitchTransition mode="out-in">
            <CSSTransition
                in={!showCalculationSummary}
                timeout={1000}
            >
                {!showCalculationSummary ? 
                    (<section className={`flex flex-col gap-16 ${showCalculationSummary ? 'container-exit' : ''}`}>
                        <section className="flex flex-col gap-4">
                            <h2 className="text-5xl">Let's work out what can SI do for your $/M flow.</h2>

                            <p className="text-2xl">Enter your typical monthly flow volumes below to demonstrate the power of SI.</p>
                        </section>

                        <FlowInput
                            toggleShowCalculationSummary={toggleShowCalculationSummary}
                        />
                    </section>) : 
                    (<CalculationContainer 
                        className={`${showCalculationSummary ? 'container-entrance' : 'hidden'}`} 
                        toggleShowCalculationSummary={toggleShowCalculationSummary}
                    />)
                }
            </CSSTransition>
        </SwitchTransition>

    </section>
}