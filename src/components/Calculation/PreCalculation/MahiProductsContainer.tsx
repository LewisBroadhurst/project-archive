import LogoContainer from "./LogoContainer";

export default function MahiProductsContainer() {
  return (
    <section className="flex flex-col items-start justify-center gap-4 md:w-[550px] md:items-center md:text-center lg:w-[800px]">
      {/* Mahi Products */}

      <h2 className="text-xs opacity-60 sm:text-lg">
        We have a range of tools that allow us to implement our Risk Management
        Strategies, analyse incoming flow, query incoming and stored data, and
        much more.
      </h2>

      <section className="flex flex-row gap-4 md:gap-10">
        <LogoContainer
          src="./echo.png"
          alt="Echo"
          className="w-20 sm:w-24"
          imgClassName="w-14"
          href="https://mahimarkets.com/software/mfxecho/"
        />
        <LogoContainer
          src="./compass.png"
          alt="Compass"
          className="w-20 sm:w-24"
          imgClassName="w-24"
          href="https://mahimarkets.com/software/mfxcompass/"
        />
        <LogoContainer
          src="./pulse.png"
          alt="Pulse"
          className="w-20 sm:w-24"
          imgClassName="w-16"
          href="https://mahimarkets.com/software/mfxpulse/"
        />
      </section>
    </section>
  );
}
