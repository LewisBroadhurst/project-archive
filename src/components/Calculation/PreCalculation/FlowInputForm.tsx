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

      <div className="flex flex-row items-baseline rounded-md border-4 bg-slate-100 text-[16px] text-slate-500 sm:text-xl">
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

        <span className="whitespace-nowrap p-4 text-xs font-bold hover:cursor-default sm:text-xl">
          Billion USD/Month
        </span>

        <button
          disabled={!flowValueInput}
          type="submit"
          className={`whitespace-nowrap border-l-4 p-4 text-xs font-bold transition-all duration-300 hover:border-orange-200 hover:bg-orange-200 sm:text-xl md:p-6`}
        >
          Calculate 💸
        </button>
      </div>
    </form>
  );
}
