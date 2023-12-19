import React, { useState } from "react";
import FlowInput from "./PreCalculation/FlowInputForm";
import CalculationContainer from "./CalculationContainer/CalculationResultsContainer";
import { CSSTransition, SwitchTransition } from "react-transition-group";
import MahiProductsContainer from "./PreCalculation/MahiProductsContainer";
import NavigationArrow from "../Navigation/NavigationArrow";

export type FlowInputObject = {
  flowValueInput: number;
  flowPnlGain: number;
  dailyFlowPnlGain: number;
};

export default function CalculationOverview() {
  const [showCalculation, setShowCalculation] = useState<boolean>(false);

  const [flowValue, setFlowValue] = useState<FlowInputObject>({
    flowValueInput: 0,
    flowPnlGain: 0,
    dailyFlowPnlGain: 0,
  });

  const handleSetShowCalculation = (event?: any) => {
    event.preventDefault();
    setShowCalculation(!showCalculation);

    if (showCalculation)
      setFlowValue({
        flowValueInput: 0,
        flowPnlGain: 0,
        dailyFlowPnlGain: 0,
      });
  };

  const handleFlowValueInputChange = (event: any) => {
    const flowValueInput = event.target.value;

    const flowValueInMillions = Math.ceil(flowValueInput) * 1_000;

    // x Mil * 20$/Mil = $PnL
    const flowPnlGain = flowValueInMillions * 20;
    const dailyFlowPnlGain = flowPnlGain / 30;

    setFlowValue({
      flowValueInput: Math.round(flowValueInput),
      flowPnlGain: Math.round(flowPnlGain),
      dailyFlowPnlGain: Math.round(dailyFlowPnlGain),
    });

    // from 1-5 input, 1-5 Lamborgini Urus
    // from 5-20 input, might be time to check out some exotic private islands
    // from 20-50 input, might be time to buy a jet to fly to your private island
  };

  // Animation Related
  const helloRef = React.useRef(null);
  const goodbyeRef = React.useRef(null);
  const nodeRef = showCalculation ? helloRef : goodbyeRef;

  return (
    <section 
      id="fi-calculation"
      className="flex flex-col items-center justify-center text-white lg:h-screen lg:snap-center"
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
              <section className="flex flex-col justify-center gap-8 lg:gap-16">
                {/* Input Tablet */}
                
                <section className="flex flex-col items-start justify-center gap-2 -mb-4 xl:-mb-10">
                  <p className="text-2xl lg:text-4xl">
                    Improving your pricing and execution techniques is great.
                    Improving profit is better.
                  </p>
                  <p className="text-lg opacity-60 lg:text-xl">
                    Enter your typical monthly flow volume below to
                    demonstrate the power of FI.
                  </p>
                </section>

                <FlowInput
                  flowValue={flowValue}
                  handleFlowValueInputChange={handleFlowValueInputChange}
                  handleSetShowCalculation={handleSetShowCalculation}
                />

                <MahiProductsContainer />
              </section>
            ) : (
              <CalculationContainer
                flowValue={flowValue}
                handleSetShowCalculation={handleSetShowCalculation}
              />
            )}
          </div>
        </CSSTransition>
      </SwitchTransition>

      <NavigationArrow href="#contact-mahi" />
    </section>
  );
}
