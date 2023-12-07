import React, { useState } from "react";
import FlowInput from "./PreCalculation/FlowInputForm";
import CalculationContainer from "./CalculationContainer/CalculationResultsContainer";
import { CSSTransition, SwitchTransition } from "react-transition-group";
import LogoContainer from "./PreCalculation/LogoContainer";
import MahiProductsContainer from "./PreCalculation/MahiProductsContainer";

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
    <section className="flex h-screen snap-center flex-col items-center justify-center p-6 text-white">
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
              <section className="flex flex-col items-center justify-center gap-10 p-10 sm:gap-16">
                {/* Input Tablet */}
                <section
                  className={`flex flex-col items-start justify-center gap-6 md:items-center`}
                >
                  <section className="flex flex-col items-start justify-center gap-2 md:items-center md:text-center">
                    <p className="text-2xl md:text-4xl">
                      Now, let's work out what SI can do for you.
                    </p>
                    <p className="text-lg opacity-60 md:text-2xl">
                      Enter your typical monthly flow volumes below to
                      demonstrate the power of SI.
                    </p>
                  </section>

                  <FlowInput
                    flowValue={flowValue}
                    handleFlowValueInputChange={handleFlowValueInputChange}
                    handleSetShowCalculation={handleSetShowCalculation}
                  />
                </section>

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
    </section>
  );
}
