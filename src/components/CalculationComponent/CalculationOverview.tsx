import React, { useState } from "react";
import FlowInput from "./FlowInputForm";
import CalculationContainer from "./CalculationResults/CalculationContainer";
import { useCalculationFromInput, useShowCalculationSummary } from "./hooks";
import { CSSTransition, SwitchTransition } from "react-transition-group";

export default function CalculationOverview () {

    const [showCalculationSummary, setShowCalculationSummary] = useState<boolean>(false)
    const toggleShowCalculationSummary = () => setShowCalculationSummary(!showCalculationSummary)

    const { flowPnlGain } = useCalculationFromInput(toggleShowCalculationSummary)

    console.log(flowPnlGain)

    const helloRef = React.useRef(null);
    const goodbyeRef = React.useRef(null);
    const nodeRef = showCalculationSummary ? helloRef : goodbyeRef;

    return <section className='flex flex-col justify-center snap-center p-5 h-screen text-white'>

        <SwitchTransition mode="out-in">
            <CSSTransition
                key={showCalculationSummary.toString()}
                nodeRef={nodeRef}
                addEndListener={(done: any): any => {
                    // @ts-ignore
                    nodeRef.current?.addEventListener("transitionend", done, false);
                }}
                classNames="fade"
            >
                <div ref={nodeRef} className="button-container">
                    {
                        !showCalculationSummary ? 
                        (<section className={`flex flex-col gap-16`}>
                            <section className="flex flex-col gap-4">
                                <h2 className="xl:text-5xl">Let's work out what can SI do for your $/M flow.</h2>

                                <p className="xl:text-2xl">Enter your typical monthly flow volumes below to demonstrate the power of SI.</p>
                            </section>

                            <FlowInput
                                toggleShowCalculationSummary={toggleShowCalculationSummary}
                            />
                        </section> 
                        ) 
                        : <CalculationContainer toggleShowCalculationSummary={toggleShowCalculationSummary}/>
                    }

                </div>
            </CSSTransition>
        </SwitchTransition>

    </section>
}