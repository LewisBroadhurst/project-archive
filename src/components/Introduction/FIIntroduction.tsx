export default function FIIntroduction() {
  return (
    <header
      id="fi-introduction"
      className="flex flex-col items-start gap-6 pt-24 text-white sm:gap-12 xl:mx-auto xl:items-center xl:pt-40 xl:text-center"
    >
      <section className="flex flex-col gap-4">
        <img
          src="./mahihlogo.png"
          alt="Mahi Logo"
          className="w-40 xl:w-32 xl:self-center"
        />

        <h1 className="text-2xl sm:text-5xl">
          Improved pricing and execution. Greater spread capture. Increased P&L generation.
        </h1>
      </section>

      <section className="flex flex-col items-center gap-4">
        <section className="flex flex-row gap-4 text-lg">
          <a 
            className="rounded-md border bg-white px-4 py-2 text-mahi-orange hover:bg-slate-200 sm:px-8 sm:py-4"
            href="#fi-calculation"
          >
            Learn More
          </a>

          <a
            className="rounded-md border px-4 py-2 hover:bg-orange-700 sm:px-8 sm:py-4"
            href="#contact-mahi"
          >
            Contact Us
          </a>
        </section>
      </section>
    </header>
  );
}
