
export default function FIIntroduction() {

  return <header 
    id="fi-introduction"
    className="flex flex-col items-center gap-6 pt-24 text-white sm:gap-12 xl:text-center xl:pt-40 xl:mx-auto"
  >

    <section className="flex flex-col gap-4">
      <img src="./mahihlogo.png" alt="Mahi Logo" className="w-40 self-center xl:w-32" />

      <h1 className="text-2xl lg:text-5xl">Improved pricing and execution. Capture more spread. Increase P&L generation.</h1>
    </section>

    <section className="flex flex-col items-center gap-4">

      <section className="flex flex-row gap-4 text-lg">
        <button className="py-4 px-8 border rounded-md bg-white text-mahi-orange hover:bg-slate-200">
          Learn More
        </button>

        <button className="py-4 px-6 border rounded-md hover:bg-orange-700">
          Contact Us
        </button>
      </section>


    </section>
  </header>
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