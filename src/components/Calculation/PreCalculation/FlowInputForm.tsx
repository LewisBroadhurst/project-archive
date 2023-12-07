import { FlowInputObject } from "../CalculationOverview";

export default function FlowInputForm({
  flowValue,
  handleSetShowCalculation,
  handleFlowValueInputChange,
}: {
  flowValue: FlowInputObject;
  handleSetShowCalculation: () => void;
  handleFlowValueInputChange: (event: any) => void;
}) {
  const { flowValueInput } = flowValue;

  return (
    <form
      className={`flex flex-col items-start text-white`}
      onSubmit={handleSetShowCalculation}
    >
      <label className="text-xs opacity-60 sm:text-sm">
        Average monthly USD flow in billions
      </label>

      <div className="flex flex-row items-baseline rounded-md border-4 bg-slate-100 text-sm text-slate-500 sm:text-xl">
        <input
          required
          type="number"
          min={1}
          minLength={1}
          className="max-w-[50px] bg-slate-100 p-2 focus:outline-none md:max-w-[200px] md:p-4"
          value={flowValueInput ? flowValueInput : ""}
          placeholder="100"
          onChange={handleFlowValueInputChange}
        />

        <span className="whitespace-nowrap p-4 font-bold text-xs sm:text-xl hover:cursor-default">
          Billion USD/Month
        </span>

        <button
          disabled={!flowValueInput}
          type="submit"
          className={`hover:border-orange-200 whitespace-nowrap border-l-4 p-4 font-bold transition-all duration-300 text-xs sm:text-xl hover:bg-orange-200 md:p-6`}
        >
          Calculate 💸
        </button>
      </div>
    </form>
  );
}
