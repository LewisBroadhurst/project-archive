import { FlowInputObject } from "../QuizOverview";
import FunFactContainer from "./FunFactContainer";

export default function CalculationContainer({
  flowValue,
  handleSetShowCalculation,
}: {
  flowValue: FlowInputObject;
  handleSetShowCalculation: () => void;
}) {
  const { flowValueInput, flowPnlGain, dailyFlowPnlGain, selectedCheckbox } = flowValue;

  const title = () => {
    if (selectedCheckbox !== "20") return "Close... The answer is $20+/M";

    return "Correct! We can improve flow yield by $20+/M";
  }

  return (
    <section className="flex flex-col items-start lg:items-center justify-center gap-10 lg:flex-row-reverse lg:gap-20">
      <FunFactContainer flowValue={flowValue} />

      {/* USD gains */}
      <section className="flex flex-col items-start justify-start gap-4 lg:w-[500px] sm:gap-8">
        <h1 className="underline underline-offset-4 text-xl sm:text-3xl">{title()} </h1>

        <section>
          <p className="text-md sm:text-2xl">
            <span className="opacity-60">
              Our simulations show we can generate a{" "}
            </span>
            <span>
              $20+/M uplift on typical flow, extracting an extra $
              {flowPnlGain.toLocaleString()} profit every month*.{" "}
            </span>
            <span></span>
          </p>
          <span className="text-sm opacity-40">
            Based on your current ${flowValueInput.toLocaleString()}{" "}
            Billion/Month flow volume.
          </span>
        </section>

        <section>
          <p className="text-md sm:text-2xl">
            <span>
              We have several clients successfully using FI in production,{" "}
            </span>
            <span className="opacity-60">
              consistently achieving a $20+/M uplift on their flow.
            </span>
          </p>
          <span className="text-sm opacity-40">
            Are you next?
          </span>
        </section>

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
            className="text-md rounded-md border-2 border-slate-300 bg-slate-100 p-2 px-4 font-bold text-mahi-orange transition-all duration-300 hover:border-orange-200 hover:bg-orange-200 sm:p-3 sm:px-6 sm:text-xl"
          >
            Learn More
          </a>

          <button
            type="button"
            className="text-white opacity-30 transition-all duration-300 hover:opacity-60"
            onClick={handleSetShowCalculation}
          >
            Reset
          </button>
        </section>
      </section>
    </section>
  );
}
