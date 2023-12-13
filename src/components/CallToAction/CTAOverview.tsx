import { Widget } from "@typeform/embed-react";

export default function CTAOverview() {
  return (
    <section
      id="contact-mahi"
      className="mx-auto flex flex-col justify-center items-start gap-6 px-6 pb-24 text-white sm:w-[350px] md:gap-20 lg:w-[800px] lg:h-screen"
    >
      <section className="flex flex-col gap-6">
        <h1 className="lg:text-center text-lg opacity-75 md:text-2xl">
          Fancy getting kitted out with industry leading risk management
          solutions & consultancy?
        </h1>

        <Widget
          id="oVhu1D2V"
          className="w-full sm:h-[400px] md:w-[450px] lg:w-[700px]"
        />
      </section>

      <section className="flex flex-col items-center gap-1">
        <p className="self-center justify-self-end">Made with 🧡</p>
        <img
          src="./MAHIHLOGO.png"
          alt="Mahi Logo"
          className="w-1/2 pb-1 md:w-1/4"
        />
        <p className="text-xs  opacity-40">*Calculations are theoretical</p>
      </section>
    </section>
  );
}
