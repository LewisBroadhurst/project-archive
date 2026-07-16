import {
  DatabaseOutlined,
  LineChartOutlined,
  TransactionOutlined,
} from "@ant-design/icons";

export default function Description() {
  return <section className="flex flex-col gap-6 text-white md:flex-row xl:mx-auto">
    <FeatureContainer>
      <DatabaseOutlined className="text-3xl" />
      <p>
        Flow Imbalance uses trade data to predict the future imbalance by
        exploiting the herding nature of retail flow.
      </p>
    </FeatureContainer>

    <FeatureContainer>
      <LineChartOutlined className="text-3xl" />
      <p>
        Our pricing and execution techniques lead to more P&L being generated
        regardless of risk management technique.
      </p>
    </FeatureContainer>

    <FeatureContainer>
      <TransactionOutlined className="text-3xl" />
      <p className="">
        Capture more spread relative to a clean mid, whilst also showing a
        very tight spread to customers with zero slippage.
      </p>
    </FeatureContainer>
  </section>
}

function FeatureContainer({ children }: any) {
  return (
    <section className="flex basis-1/3 flex-col gap-4 rounded-md border bg-white p-4 text-center text-mahi-orange lg:text-xl">
      {children}
    </section>
  );
}
