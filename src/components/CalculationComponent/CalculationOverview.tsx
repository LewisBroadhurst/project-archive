import React from "react";
import FlowInput from "./FlowInputForm";
import CalculationContainer from "./CalculationResults/CalculationContainer";

export default function CalculationOverview () {

    const [showCalculationResults, setShowCalculationResults] = React.useState<boolean>(false)

    return <section className='flex flex-col justify-center snap-center h-screen gap-20 text-white'>
        <section className="flex flex-col gap-4">
            <h2 className="text-5xl">Let's work out what can SI do for your $/M flow.</h2>

            <p className="text-2xl">Enter your typical monthly flow volumes below to demonstrate the power of SI.</p>
        </section>
        
        <FlowInput setShowCalculationResults={setShowCalculationResults} />

        {
            showCalculationResults &&
            <CalculationContainer 
                showCalculationResults={showCalculationResults}
                setShowCalculationResults={setShowCalculationResults}
            />
        }
    </section>
}