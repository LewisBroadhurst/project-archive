import { Widget } from "@typeform/embed-react";

export default function CTAOverview() {
  return (
    <section
      id="contact-mahi"
      className="mx-auto flex h-screen flex-col justify-center gap-6 p-6 text-white sm:w-[350px] md:gap-20 lg:w-[800px]"
    >
      <section className="flex flex-col gap-6">
        <h1 className="text-center text-lg opacity-75 md:text-2xl">
          Fancy getting kitted out with industry leading risk management
          solutions & consultancy?
        </h1>

        <section className="flex flex-col gap-4 self-center">
          <Widget
            id="oVhu1D2V"
            className="min-h-[350px] w-full sm:h-[400px] md:w-[450px] lg:w-[700px]"
          />
        </section>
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
