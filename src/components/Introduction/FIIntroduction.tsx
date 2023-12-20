import React from "react";
import Typed from "typed.js";
import NavigationArrow from "../Navigation/NavigationArrow";

export default function FIIntroduction() {

  return (
    <header 
      id="fi-introduction"
      className="flex flex-col justify-center items-center gap-6 pt-24 text-white sm:gap-12 lg:h-screen lg:snap-center xl:p-0"
    >
      <section className="flex flex-col gap-4 border rounded-md p-4">
        <img src="./mahihlogo.png" alt="Mahi Logo" className="w-40" />
        <h1 className="flex flex-row flex-wrap items-baseline gap-2 text-3xl md:gap-4 md:text-5xl">Flow Imbalance</h1>
        <span className="text-sm italic opacity-60">
          Pricing and Execution Techniques
        </span>
        <p className="text-2xl lg:text-4xl">
          Improving your pricing and execution techniques is great.
          Improving profit is better.
        </p>
      </section>

      <NavigationArrow href="#fi-calculation" />
    </header>
  );
}

{/* <p>
Flow Imbalance uses trade data to predict the future imbalance (i.e. will there be more buyers than sellers in 30, 60 or 180 seconds time) 
by exploiting the herding nature of retail flow.
</p>

<p>
Pricing and execution techniques lead to more P&L being generated regardless of the risk management technique used by making it more expensive 
for the higher volume side and cheaper for the lower volume side. 
</p>

<p>
This enables you to capture more spread relative to a clean mid, whilst also showing a very tight spread to customers with zero slippage.
</p> */}