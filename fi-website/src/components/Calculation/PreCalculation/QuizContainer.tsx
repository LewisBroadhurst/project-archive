import { FlowInputObject } from "../QuizOverview";

export default function QuizContainer({
  flowValue,
  handleFlowValueInputChange,
  handleRadioInputChange,
  handleSetShowCalculation,
}: {
  flowValue: FlowInputObject;
  handleFlowValueInputChange: (event: any) => void;
  handleRadioInputChange: (event: any) => void;
  handleSetShowCalculation: () => void;
}) {

  const { flowValueInput, } = flowValue

  return (
    <section className="flex flex-col gap-6">

      <section className="flex flex-col md:gap-1">
        <h2 className="text-4xl md:text-5xl">Calculating the value add of Flow Imbalance.</h2>
        <h3 className="text-lg md:text-2xl opacity-70">How will your bottom line be improved?</h3>
      </section>

      <form className="flex flex-col items-start gap-6" onSubmit={handleSetShowCalculation}>

        <div className="flex flex-col gap-0.5">
          <label htmlFor="" className="opacity-60 text-sm">Monthly flow in $Billions</label>
          
          <div className="flex flex-row items-baseline rounded-md border-4 bg-white text-[16px] text-slate-500 sm:text-xl">
            <input
              required
              type="number"
              min={1}
              minLength={1}
              className="max-w-[50px] p-2 focus:outline-none md:max-w-[200px] md:p-4"
              value={flowValueInput ? flowValueInput : ""}
              placeholder="100"
              onChange={handleFlowValueInputChange}
            />

            <span className="whitespace-nowrap p-4 text-xs font-bold hover:cursor-default sm:text-xl">
              Billion USD/Month
            </span>
          </div>
        </div>

        <section className="flex flex-col gap-2">

          <h3 className="opacity-60 text-sm sm:text-xl">What $/M impact do you believe Flow Imbalance could have on your flow?</h3>

          <div className="flex flex-row items-baseline gap-2">
            <QuizCheckbox
              value="5"
              onClick={handleRadioInputChange}
            />
            <label htmlFor="">
              $5+/M
            </label>
          </div>

          <div className="flex flex-row items-baseline gap-2">
            <QuizCheckbox
              value="10"
              onClick={handleRadioInputChange}
            />
            <label htmlFor="">
              $10+/M
            </label>
          </div>

          <div className="flex flex-row items-center gap-2">
            <QuizCheckbox
              value="20" 
              onClick={handleRadioInputChange}
            />
            <label htmlFor="">
              $20+/M
            </label>
          </div>

        </section>

        <button 
          type="submit"
          className="rounded-md bg-white px-4 py-2 text-slate-500 font-bold border-4 hover:bg-slate-200 sm:px-8 sm:py-4"
        >
          Calculate 📈
        </button>
      </form>
    </section>
  );
}

function QuizCheckbox({value, onClick}: {value: string, onClick: (event: any) => void}) {
  return <input 
    required
    name="quizInput"
    value={value}
    onClick={onClick}
    className="h-4 w-4" 
    type="radio" 
    id="quizInput" 
  />;
}
