import React, { useState } from "react"

type FlowInputObject = {
    flowValueInput: number
    flowPnlGain: number
    dailyFlowPnlGain: number
}

export function useShowCalculationSummary() {

    const [showCalculationSummary, setShowCalculationSummary] = useState<boolean>(false)

    const toggleShowCalculationSummary = () => setShowCalculationSummary(!showCalculationSummary)

    return {
        showCalculationSummary,
        toggleShowCalculationSummary
    }
}

export function useCalculationFromInput(toggleShowCalculationSummary: any) {

    const [flowValue, setFlowValue] = useState<FlowInputObject>({
        flowValueInput: 0,
        flowPnlGain: 0,
        dailyFlowPnlGain: 0
    })

    const {
        flowValueInput,
        flowPnlGain,
        dailyFlowPnlGain
    } = flowValue

    const handleFlowValueInputChange = (event: any) => {
        setFlowValue({...flowValue, flowValueInput: event.target.value})
        console.log(flowValue)
    }

    const handleCalculateFlowClick = (event: any) => {
        event.preventDefault()
        
        toggleShowCalculationSummary()

        const flowValueInMillions = (Math.ceil(flowValueInput)) * 1_000
        const flowPnlGain = flowValueInMillions * 20
        const dailyFlowPnlGain = flowPnlGain / 30

        setFlowValue({...flowValue, flowPnlGain, dailyFlowPnlGain})

        // from 1-5 input, 1-5 Lamborgini Urus
        // from 5-20 input, might be time to check out some exotic private islands
        // from 20-50 input, might be time to buy a jet to fly to your private island
    }

    return {
        flowValueInput,
        flowPnlGain,
        dailyFlowPnlGain,
        handleFlowValueInputChange,
        handleCalculateFlowClick
    }

}