import React from "react";
import FlowInput from "./FlowInput";

export default function CalculationOverview () {

    return <section className='flex flex-col gap-8'>
        <p className="text-2xl text-white">Lets work out how much we can improve your flow.</p>

        <FlowInput />
    </section>
}