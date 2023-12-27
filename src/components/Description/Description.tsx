import { DatabaseOutlined, LineChartOutlined, TransactionOutlined } from "@ant-design/icons";
import { ReactElement } from "react";

export default function Description() {

    return <section
        className="flex flex-row gap-6 text-white sm:gap-12 xl:mx-auto"
    >

        <FeatureContainer>
            <DatabaseOutlined className="text-3xl" />
            <p>Flow Imbalance uses trade data to predict the future imbalance by exploiting the herding nature of retail flow.</p>
        </FeatureContainer>

        <FeatureContainer>
            <LineChartOutlined className="text-3xl" />
            <p>Our pricing and execution techniques lead to more P&L being generated regardless of risk management technique.</p>
        </FeatureContainer>

        <FeatureContainer>
            <TransactionOutlined className="text-3xl" />
            <p>Capture more spread relative to a clean mid, whilst also showing a very tight spread to customers with zero slippage.</p>
        </FeatureContainer>

    </section>
}

function FeatureContainer({children}: any) {

    return <section className="flex flex-col text-center gap-6 border p-4 rounded-md basis-1/3 bg-white text-mahi-orange">
        {children}
    </section>
}