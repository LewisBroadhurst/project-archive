import React from "react";
import Typed from "typed.js";
import NavigationArrow from "../Navigation/NavigationArrow";

export default function FIIntroduction() {
  const siStrings = React.useRef(null);

  React.useEffect(() => {
    const typed = new Typed(siStrings.current, {
      strings: [
        "Introducing FI",
        "Increased $/M",
        "Lower hedging costs",
        "Higher spread retention",
        "A bonus from the boss?",
        "Introducing FI",
      ],
      typeSpeed: 75,
    });

    return () => {
      // Destroy Typed instance during cleanup to stop animation
      typed.destroy();
    };
  }, []);

  return (
    <header 
      id="fi-introduction"
      className="flex flex-col justify-center gap-6 pt-24 text-white sm:gap-12 lg:h-screen lg:snap-center xl:p-0"
    >
      <section className="flex flex-col gap-2">
        <img src="./mahihlogo.png" alt="Mahi Logo" className="w-40" />
        <h1 className="flex flex-row flex-wrap items-baseline gap-2 text-3xl md:gap-4 md:text-5xl"><span ref={siStrings} /></h1>
      </section>

      <section className="flex flex-col gap-6">
        <section className="flex flex-col gap-1">
          <h2 className="text-2xl md:text-3xl">
            Flow Imbalance
          </h2>
          <span className="text-sm italic opacity-60">
            Pricing and Execution Techniques
          </span>
        </section>

        <div className="h-[2px] rounded-sm bg-white"></div>

        <section className="sm:text-md flex flex-col gap-4 text-sm opacity-80 md:text-xl">
          <p>
            Flow Imbalance uses trade data to predict the future imbalance (i.e. will there be more buyers than sellers in 30, 60 or 180 seconds time) 
            by exploiting the herding nature of retail flow.
          </p>

          <p>
            Pricing and execution techniques make for more PnL being generated regardless of the risk management technique used by making it more expensive 
            for the higher volume side and cheaper for the lower volume side. 
          </p>

          <p>
            This enables you to capture more spread relative to a clean mid, whilst also showing a very tight spread to customers with zero slippage.
          </p>
        </section>
      </section>

      <NavigationArrow href="#fi-calculation" />
    </header>
  );
}
