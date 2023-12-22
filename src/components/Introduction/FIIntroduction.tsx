import React from "react";
import Typed from "typed.js";
import NavigationArrow from "../Navigation/NavigationArrow";

export default function FIIntroduction() {

  return (
    <header 
      id="fi-introduction"
      className="flex flex-row justify-center items-center gap-6 pt-24 text-white sm:gap-12 xl:pt-40"
    >
      <section className="flex flex-col gap-4 p-4">
        <img src="./mahihlogo.png" alt="Mahi Logo" className="w-40" />

        <h1 className="text-2xl lg:text-4xl">
          Improving your pricing and execution techniques is great.
          Improving profit is better.
        </h1>
      </section>

      <section className="bg-mahi-orange bg-opacity-30 rounded-md p-5 flex flex-col gap-2 opacity-70">
        <section className="flex flex-col gap-4">
          <section className="flex flex-row justify-between text-3xl">
            <h1>Flow Imbalance</h1>

            <h1>20$+/M</h1>
          </section>

          <section className="flex flex-col gap-1">
            <p>Uses trade data to predict the future imbalance by exploiting the herding nature of retail flow.</p>
            <p>Pricing and execution techniques lead to more P&L being generated regardless of the risk management technique used.</p>
            <p>This enables you to capture more spread relative to a clean mid, whilst also showing a very tight spread.</p>
          </section>
        </section>
      </section>

      {/* <section className="bg-mahi-orange bg-opacity-30 rounded-md p-5 flex flex-col gap-2 opacity-70">
        <h2 className="text-3xl">Flow Imbalance</h2>

        <p>Uses trade data to predict the future imbalance by exploiting the herding nature of retail flow.</p>

        <p>Pricing and execution techniques lead to more P&L being generated regardless of the risk management technique used.</p>

        <p>This enables you to capture more spread relative to a clean mid, whilst also showing a very tight spread.</p>
      </section> */}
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