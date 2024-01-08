import React, { useState } from "react";
import CalculationContainer from "./CalculationContainer/CalculationResultsContainer";
import { CSSTransition, SwitchTransition } from "react-transition-group";
import QuizContainer from "./PreCalculation/QuizContainer";

export type FlowInputObject = {
  flowValueInput: number;
  flowPnlGain: number;
  dailyFlowPnlGain: number;
  selectedCheckbox: string;
};

export default function CalculationOverview() {
  const [showCalculation, setShowCalculation] = useState<boolean>(false);

  const [flowValue, setFlowValue] = useState<FlowInputObject>({
    flowValueInput: 0,
    flowPnlGain: 0,
    dailyFlowPnlGain: 0,
    selectedCheckbox: "",
  });

  const handleSetShowCalculation = (event?: any) => {
    event.preventDefault();
    setShowCalculation(!showCalculation);

    if (showCalculation)
      setFlowValue({
        flowValueInput: 0,
        flowPnlGain: 0,
        dailyFlowPnlGain: 0,
        selectedCheckbox: "",
      });
  };

  const handleFlowValueInputChange = (event: any) => {
    const flowValueInput = event.target.value;

    const flowValueInMillions = Math.ceil(flowValueInput) * 1_000;

    // x Mil * 20$/Mil = $PnL
    const flowPnlGain = flowValueInMillions * 20;
    const dailyFlowPnlGain = flowPnlGain / 30;

    setFlowValue({
      ...flowValue,
      flowValueInput: Math.round(flowValueInput),
      flowPnlGain: Math.round(flowPnlGain),
      dailyFlowPnlGain: Math.round(dailyFlowPnlGain),
    });

    console.log(flowValue)
  };

  const handleRadioInputChange = (event: any) => {
    const selectedCheckbox = event.target.value

    setFlowValue({
      ...flowValue,
      selectedCheckbox,
    })

    console.log(flowValue)
  }

  // Animation Related
  const helloRef = React.useRef(null);
  const goodbyeRef = React.useRef(null);
  const nodeRef = showCalculation ? helloRef : goodbyeRef;

  return (
    <section
      id="fi-calculation"
      className="flex flex-col items-start justify-center text-white"
    >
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
            {!showCalculation ? (
              <QuizContainer 
                flowValue={flowValue}
                handleFlowValueInputChange={handleFlowValueInputChange}
                handleRadioInputChange={handleRadioInputChange}
                handleSetShowCalculation={handleSetShowCalculation}
              />
            ) : (
              <CalculationContainer
                flowValue={flowValue}
                handleSetShowCalculation={handleSetShowCalculation}
              />
            )}
          </div>
        </CSSTransition>
      </SwitchTransition>
    </section>
  );
}
