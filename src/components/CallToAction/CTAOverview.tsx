import { Widget } from "@typeform/embed-react";

export default function CTAOverview() {
  return (
    <section
      id="contact-mahi"
      className="xl:[800px] mx-auto flex flex-col items-start justify-center gap-6 pb-24 text-white lg:gap-20 lg:pb-0 xl:pb-40"
    >
      <section className="flex flex-col gap-6">
        <h1 className="text-lg md:text-2xl">
          Fancy getting kitted out with industry leading risk management
          solutions & consultancy?
        </h1>

        <Widget
          id="oVhu1D2V"
          className="min-h-[300px] w-full lg:min-h-[400px]"
        />
      </section>

      <section className="flex flex-col items-center gap-1">
        <p className="self-center justify-self-end">Made with 🧡</p>
        <img
          src="./mahihlogo.png"
          alt="Mahi Logo"
          className="w-1/2 pb-1 md:w-1/4"
        />
        <p className="text-xs opacity-40">*Calculations are theoretical</p>
      </section>
    </section>
  );
}
