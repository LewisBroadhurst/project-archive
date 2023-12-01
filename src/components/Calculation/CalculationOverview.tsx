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

    return <section className='flex flex-col justify-center items-center snap-center p-5 h-screen text-white'>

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
                <div ref={nodeRef}>
                    {
                        !showCalculation ? 
                        (<section className="flex flex-row items-center gap-32">

                            <section className="flex flex-col gap-8 w-80">
                                <div className="p-2 py-4 h-24 bg-white rounded-md opacity-60 flex justify-center flex-col duration-500 transition-all hover:scale-105 hover:opacity-100 hover:cursor-pointer">
                                    <img src="./compass.png" alt="Compass" />
                                </div>

                                <div className="p-2 py-4 h-24 bg-white rounded-md opacity-60 flex justify-center flex-col duration-500 transition-all hover:scale-105 hover:opacity-100 hover:cursor-pointer">
                                    <img src="./echo.png" alt="Echo" className="w-20"/>
                                </div>

                                <div className="p-2 py-4 h-24 bg-white rounded-md opacity-60 flex justify-center flex-col duration-500 transition-all hover:scale-105 hover:opacity-100 hover:cursor-pointer">
                                    <img src="./pulse.png" alt="Pulse" className="w-24" />
                                </div>
                            </section>

                            <section className={`flex flex-col justify-center gap-16`}>

                                <section className="flex flex-col gap-2">
                                        <h2 className="text-3xl">
                                            We have a range of tools that allow us to implement our Risk Management Strategies, 
                                            analyse incoming flow, query incoming and stored data, and much more.
                                        </h2>
                                        <p className="text-md opacity-60">Click a tool on the left to learn about our products.</p>
                                </section>

                                <section className="flex flex-col gap-4">
                                    <section>
                                        <h2 className="text-xl md:text-3xl">For now, let's work out what can SI do for your $/M flow.</h2>

                                        <p className="text-md opacity-60">Enter your typical monthly flow volumes below to demonstrate the power of SI.</p>
                                    </section>

                                    <FlowInput
                                        flowValue={flowValue}
                                        handleFlowValueInputChange={handleFlowValueInputChange}
                                        handleSetShowCalculation={handleSetShowCalculation}
                                    />
                                </section>

                            </section> 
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