import React, { useState } from "react"

type FlowInputObject = {
    flowValueInput: number
    flowValueInputInMillions: number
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

    // const { toggleShowCalculationSummary } = useShowCalculationSummary()

    const [flowValue, setFlowValue] = useState<FlowInputObject>({
        flowValueInput: 0,
        flowValueInputInMillions: 0
    })

    const {
        flowValueInput,
        flowValueInputInMillions
    } = flowValue

    const handleFlowValueInputChange = (event: any) => {
        setFlowValue({...flowValue, flowValueInput: event.target.value})
        console.log(flowValue)
    }

    const handleCalculateFlowClick = (event: any) => {
        event.preventDefault()
        
        toggleShowCalculationSummary()

        const flowValueInMillions = (Math.ceil(flowValueInput)) * 1_000_000_000_000
        setFlowValue({...flowValue, flowValueInputInMillions: flowValueInMillions})
    }

    return {
        flowValueInput,
        flowValueInputInMillions,
        handleFlowValueInputChange,
        handleCalculateFlowClick
    }

}