import CalculationChart from "./CalculationChart";
import { FlowInputObject } from "../CalculationOverview";
import FunFactContainer from "./FunFactContainer";

export default function CalculationContainer({
  flowValue,
  handleSetShowCalculation,
}: {
  flowValue: FlowInputObject;
  handleSetShowCalculation: () => void;
}) {
  const { flowValueInput, flowPnlGain, dailyFlowPnlGain } = flowValue;

  return (
    <section className="flex flex-col items-center justify-center gap-10 lg:flex-row-reverse lg:gap-20">
      <FunFactContainer flowValue={flowValue} />

      {/* USD gains */}
      <section className="flex flex-col items-start justify-start gap-4 sm:w-[500px] sm:gap-8">
        <h1 className="border-b-2 pb-1 text-xl sm:text-center sm:text-3xl">
          Breaking down the numbers...
        </h1>

        <p className="text-md sm:text-2xl">
          <span className="opacity-60">Our data shows we can get a </span>
          <span className="font-bold text-opacity-100">
            20$/M uplift on typical flow.{" "}
          </span>
          <span className="opacity-60">
            With your monthly flow of ${flowValueInput.toLocaleString()} Billion
            we could bring in an{" "}
          </span>
          <span className="font-bold text-white">
            extra ${flowPnlGain.toLocaleString()} every month*.
          </span>
        </p>

        <section className="text-md flex flex-col gap-1 sm:text-2xl">
          <p>What impact would that have on your business?</p>
          <p className="text-sm opacity-40">
            Pssst. By the way, today you've potentially missed out on $
            {dailyFlowPnlGain.toLocaleString()}.
          </p>
        </section>

        <section className="flex flex-row gap-10 scroll-smooth">
          <a
            href="#contact-mahi"
            type="button"
            className="text-md rounded-md border-2 border-slate-300 bg-slate-100 p-2
                        px-4 font-bold text-orange-600 hover:border-orange-200 hover:bg-orange-200 sm:p-3 sm:px-6 sm:text-xl"
          >
            Learn More
          </a>

          <button
            type="button"
            className="text-white opacity-30 hover:opacity-60"
            onClick={handleSetShowCalculation}
          >
            Reset
          </button>
        </section>
      </section>
    </section>
  );
}
