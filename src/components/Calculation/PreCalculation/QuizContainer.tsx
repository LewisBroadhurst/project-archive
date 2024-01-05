export default function QuizContainer() {
  return (
    <section className="flex flex-col gap-8">
      <h2 className="text-5xl">Flow Imbalance Pub Quiz</h2>
      <form className="flex flex-col items-start gap-2 text-xl">
        <div className="flex flex-row items-baseline gap-2">
          <QuizCheckbox />
          <label htmlFor="">
            Can implementing FI lead to an 20$+/M increase on inbound flow?
          </label>
        </div>

        <div className="flex flex-row items-baseline gap-2">
          <QuizCheckbox />
          <label htmlFor="">
            Does flow imbalance exploit the herding nature of retail traders to
            predict the future imbalance of flow?
          </label>
        </div>

        <div className="flex flex-row items-center gap-2">
          <QuizCheckbox />
          <label htmlFor="">
            Will using FI allow you to predict the market 100% of the time?
          </label>
        </div>

        <button className="rounded-md border bg-white px-4 py-2 text-mahi-orange">
          Submit
        </button>
      </form>
    </section>
  );
}

function QuizCheckbox() {
  return <input className="h-4 w-4" type="checkbox" name="" id="" />;
}
