
export default function FIIntroduction() {

  return <header 
    id="fi-introduction"
    className="flex flex-col items-center gap-6 pt-24 text-white sm:gap-12 xl:text-center xl:pt-40 xl:mx-auto"
  >

    <section className="flex flex-col gap-4">
      <img src="./mahihlogo.png" alt="Mahi Logo" className="w-40 self-center xl:w-32" />

      <h1 className="text-2xl lg:text-5xl">Improved pricing and execution. Greater spread capture. Increased P&L generation.</h1>
    </section>

    <section className="flex flex-col items-center gap-4">

      <section className="flex flex-row gap-4 text-lg">
        <button className="py-4 px-8 border rounded-md bg-white text-mahi-orange hover:bg-slate-200">
          Learn More
        </button>

        <a 
          className="py-4 px-6 border rounded-md hover:bg-orange-700"
          href="#contact-mahi"
        >
          Contact Us
        </a>
      </section>


    </section>
  </header>
}