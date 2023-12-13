import React from "react";
import Typed from "typed.js";

export default function FIIntroduction() {
  const fiStrings = React.useRef(null);

  React.useEffect(() => {
    const typed = new Typed(fiStrings.current, {
      strings: [
        "FI.",
        "increased $/M.",
        "lower hedging costs.",
        "higher spread retention.",
        "a bonus from the boss?",
        "FI.",
      ],
      typeSpeed: 80,
    });

    return () => {
      // Destroy Typed instance during cleanup to stop animation
      typed.destroy();
    };
  }, []);

  return (
    <header 
      id="SI-introduction"
      className="flex flex-col justify-center gap-6 px-6 pt-24 text-white sm:gap-12 md:gap-20 lg:h-screen xl:p-0"
    >
      <section className="flex flex-col gap-2">
        <img src="./MAHIHLOGO.png" alt="Mahi Logo" className="w-40 md:w-60" />
        <h1 className="flex flex-row flex-wrap items-baseline gap-2 text-3xl md:gap-4 md:text-6xl">
          Introducing <span ref={fiStrings} />
        </h1>
      </section>

      <section className="flex flex-col gap-6">
        <section className="flex flex-col gap-1">
          <h2 className="text-2xl text-white md:text-3xl">
            Systematic Internalistion
          </h2>
          <span className="text-sm italic opacity-60">
            Risk Management Strategy
          </span>
        </section>

        <div className="h-[2px] rounded-sm bg-white"></div>

        <section className="sm:text-md flex flex-col gap-4 text-sm opacity-80 md:text-xl">
          <p className="font-bold">
            Our new B-Book risk management strategy, increasing typical $/M P&L
            yields by 20+ $/M.
          </p>

          <p>
            Avoid the pitfalls associated with the accumulation of large risk
            positions and resulting PnL swings by keeping risk bound to a time
            limited window.
          </p>

          <p>
            Clear risk at discrete intervals using advanced hedging techniques
            and predictive signals to maximise the opportunity for
            internalisation in the portfolio, whilst reducing the possibility of
            PnL variations and over-hedging.
          </p>
        </section>
      </section>
    </header>
  );
}
