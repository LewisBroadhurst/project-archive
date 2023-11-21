import React, { useState } from "react";
import FlowInput from "./FlowInputForm";
import CalculationContainer from "./CalculationResultsContainer";
import { CSSTransition, SwitchTransition } from "react-transition-group";

export type FlowInputObject = {
    flowValueInput: number
    flowPnlGain: number
    dailyFlowPnlGain: number
}

export default function CalculationOverview () {

    const [showCalculation, setShowCalculation] = useState<boolean>(false)

    const [flowValue, setFlowValue] = useState<FlowInputObject>({
        flowValueInput: 0,
        flowPnlGain: 0,
        dailyFlowPnlGain: 0
    })

    const handleSetShowCalculation = (event?: any) => {
        event.preventDefault()
        setShowCalculation(!showCalculation)
        console.log(showCalculation, flowValue)
    }

    const handleFlowValueInputChange = (event: any) => {
        const flowValueInput = event.target.value

        const flowValueInMillions = (Math.ceil(flowValueInput)) * 1_000

        // x Mil * 20$/Mil = $PnL
        const flowPnlGain = flowValueInMillions * 20
        const dailyFlowPnlGain = flowPnlGain / 30

        setFlowValue({
            flowValueInput: flowValueInput, 
            flowPnlGain: flowPnlGain, 
            dailyFlowPnlGain: dailyFlowPnlGain
        })

        console.log(showCalculation, flowValue)

        // from 1-5 input, 1-5 Lamborgini Urus
        // from 5-20 input, might be time to check out some exotic private islands
        // from 20-50 input, might be time to buy a jet to fly to your private island
    }

    

    // Animation Related
    const helloRef = React.useRef(null);
    const goodbyeRef = React.useRef(null);
    const nodeRef = showCalculation ? helloRef : goodbyeRef;

    return <section className='flex flex-col justify-center snap-center p-5 h-screen text-white'>

        <SwitchTransition mode="out-in">
            <CSSTransition
                key={showCalculation.toString()}
                nodeRef={nodeRef}
                addEndListener={(done: any): any => {
                    // @ts-ignore
                    nodeRef.current?.addEventListener("transitionend", done, false);
                }}
                classNames="fade"
            >
                <div ref={nodeRef} className="button-container">
                    {
                        !showCalculation ? 
                        (<section className={`flex flex-col gap-16`}>
                            <section className="flex flex-col gap-4">
                                <h2 className="text-3xl md:text-5xl">Let's work out what can SI do for your $/M flow.</h2>

                                <p className="text-xl md:text-2xl">Enter your typical monthly flow volumes below to demonstrate the power of SI.</p>
                            </section>

                            <FlowInput
                                flowValue={flowValue}
                                handleFlowValueInputChange={handleFlowValueInputChange}
                                handleSetShowCalculation={handleSetShowCalculation}
                            />
                        </section> 
                        ) 
                        : <CalculationContainer 
                            flowValue={flowValue}
                            handleSetShowCalculation={handleSetShowCalculation} 
                        />
                    }

                </div>
            </CSSTransition>
        </SwitchTransition>

    </section>
}