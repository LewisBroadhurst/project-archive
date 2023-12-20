
export default function QuizContainer() {

    return <section>
        <h2>Flow Imbalance Quiz</h2>
        <form className="flex flex-col gap-2 text-xl">
            <div className="flex flex-row items-baseline gap-2">
                <input className="w-4 h-4" type="checkbox" name="" id="" />
                <label htmlFor="">Can implementing FI lead to an 20$+/M increase on inbound flow?</label>
            </div>

            <div className="flex flex-row items-center gap-2">
                <input type="checkbox" name="" id="" />
                <label htmlFor="">Does flow imbalance exploit the herding nature of retail traders to predict the future imbalance of flow?</label>
            </div>

            <div className="flex flex-row items-center gap-2">
                <input type="checkbox" name="" id="" />
                <label htmlFor="">Flow imbalance </label>
            </div>

            <div className="flex flex-row items-center gap-2">
                <input type="checkbox" name="" id="" />
                <label htmlFor="">Will using FI allow you to predict the market 100% of the time?</label>
            </div>

            <button className="border p-2 rounded-md">Submit</button>
        </form>
    </section>
}