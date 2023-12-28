import "./App.css";
import FIIntroduction from "./components/Introduction/FIIntroduction";
import CalculationOverview from "./components/Calculation/QuizOverview";
import CTAOverview from "./components/CallToAction/CTAOverview";
import Description from "./components/Description/Description";

function App() {
  return <main className="bg-mahi-orange">
    <section className="mx-auto flex flex-col gap-40 px-6 sm:px-20 xl:max-w-[1000px] [--duration:500ms]">

      <FIIntroduction />

      <Description />

      {/* <CalculationOverview /> */}

      <CTAOverview />
    </section>
  </main>
}

export default App;
