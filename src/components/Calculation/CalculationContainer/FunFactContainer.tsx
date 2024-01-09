import { FlowInputObject } from "../QuizOverview";

function FunFactValuesContainer({ children }: { children: React.ReactNode }) {
  return (
    <section className="flex flex-col text-2xl sm:gap-1 sm:text-3xl">
      {children}
    </section>
  );
}

function FunFactLabel({ children }: { children: React.ReactNode }) {
  return <span className="text-sm opacity-75 sm:text-base">{children}</span>;
}

export default function FunFactContainer({
  flowValue,
}: {
  flowValue: FlowInputObject;
}) {
  const { flowValueInput, flowPnlGain } = flowValue;

  function renderMonthlyValueAdd() {
    if (flowValueInput < 10) {
      return (
        <>
          <FunFactValuesContainer>
            <span>Hublot</span>
            <span>Rolex</span>
            <span>Patek Phillipe</span>
          </FunFactValuesContainer>

          <FunFactLabel>The choice is yours.</FunFactLabel>
        </>
      );
    }

    if (flowValueInput < 50) {
      return (
        <>
          <FunFactValuesContainer>
            <span>Porsche</span>
            <span>Aston Martin</span>
            <span>Lamborghini</span>
          </FunFactValuesContainer>

          <FunFactLabel>Give us a ride?</FunFactLabel>
        </>
      );
    }

    return (
      <>
        <FunFactValuesContainer>
          <span>Fine Art</span>
          <span>Vintage Wine Collection</span>
          <span>Historic Real Estate</span>
        </FunFactValuesContainer>

        <FunFactLabel>So cultured.</FunFactLabel>
      </>
    );
  }

  function renderYearlyValueAdd() {
    if (flowValueInput < 10) {
      return (
        <>
          <FunFactValuesContainer>
            <span>Porsche</span>
            <span>Aston Martin</span>
            <span>Lamborghini</span>
          </FunFactValuesContainer>

          <FunFactLabel>Give us a ride?</FunFactLabel>
        </>
      );
    }

    if (flowValueInput < 50) {
      return (
        <>
          <FunFactValuesContainer>
            <span>Fine Art</span>
            <span>Vintage Wine Collection</span>
            <span>Historic Real Estate</span>
          </FunFactValuesContainer>

          <FunFactLabel>So cultured.</FunFactLabel>
        </>
      );
    }

    return (
      <>
        <FunFactValuesContainer>
          <span>Private Jet</span>
          <span>NY Penthouse</span>
          <span>Carribean Island</span>
        </FunFactValuesContainer>

        <FunFactLabel>By the way, we're free next week...</FunFactLabel>
      </>
    );
  }

  return (
    <section className="flex w-full flex-row rounded-md border lg:w-[400px] lg:flex-col">
      <section className="hidden flex-1 flex-col gap-4 border-r p-4 sm:gap-6 sm:p-6 md:flex lg:border-b lg:border-r-0">
        <section className="flex flex-row justify-between border-b pb-1 text-sm opacity-75 sm:text-base">
          <h2>Monthly Value Add</h2>
          <h2>${flowPnlGain.toLocaleString()}</h2>
        </section>

        {renderMonthlyValueAdd()}
      </section>

      <section className="flex flex-1 flex-col gap-4 p-4 sm:gap-6 sm:p-6">
        <section className="flex flex-row justify-between border-b pb-1 text-sm opacity-75 sm:text-base">
          <h2>Yearly Value Add</h2>
          <h2>${(flowPnlGain * 12).toLocaleString()}</h2>
        </section>

        {renderYearlyValueAdd()}
      </section>
    </section>
  );
}
