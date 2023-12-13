import "./App.css";
import SIIntroduction from "./components/Introduction/SIIntroduction";
import CalculationOverview from "./components/Calculation/CalculationOverview";
import CTAOverview from "./components/CallToAction/CTAOverview";
import FIIntroduction from "./components/Introduction/FIIntroduction";

function App() {
  return (
    <main className="bg-[#FF4514]">
      <section className="mx-auto flex flex-col gap-40 px-6 sm:px-20 xl:max-w-[1000px]">
        <SIIntroduction />

        {/* <FIIntroduction /> */}

        <CalculationOverview />

        <CTAOverview />
      </section>
    </main>
  );
}

export default App;
