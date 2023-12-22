import "./App.css";
import SIIntroduction from "./components/Introduction/SIIntroduction";
import CalculationOverview from "./components/Calculation/CalculationOverview";
import CTAOverview from "./components/CallToAction/CTAOverview";
import NavigationArrow from "./components/Navigation/NavigationArrow";

function App() {
  return (
    <main className="bg-mahi-orange">
      <section className="mx-auto flex flex-col gap-40 px-6 sm:px-20 xl:max-w-[1000px]">
        <SIIntroduction />

        <CalculationOverview />

        <CTAOverview />
      </section>
    </main>
  );
}

export default App;
