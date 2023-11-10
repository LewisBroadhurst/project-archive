import React from "react";
import Typed from "typed.js";

export default function HeaderIntroduction() {

    const siStrings = React.useRef(null);

    React.useEffect(() => {
        const typed = new Typed(siStrings.current, {
            strings: ['SI.', 'increased $/M.', 'lower hedging costs.', 'higher spread retention.', 'a bonus from the boss?', 'SI.'],
            typeSpeed: 80,
        });

        return () => {
            // Destroy Typed instance during cleanup to stop animation
            typed.destroy();
        };
    }, []);


    return <header className='flex flex-col gap-20 text-white'>
        <section className="">
            <h1 className="text-3xl">We are Mahi.</h1>
            <h1 className="text-6xl flex flex-row flex-wrap items-baseline gap-4">Introducing <span ref={siStrings} /></h1>
        </section>

        <section className="flex flex-col gap-6">
            <section className="flex flex-col gap-1">
                <h2 className="text-3xl text-white">Systematic Internalistion</h2>
                <span className="text-sm italic">Risk Management Strategy</span>
            </section>

            <div className="h-[2px] rounded-sm bg-white"></div>

            {/* <ol className="text-xl text-slate-100 list-inside pl-4">
                <li className="list-decimal">Our proprietary risk reducing strategy, shown to increase typical $/M by 55%.</li>
                <li className="list-decimal">Lorem ipsum dolor sit amet consectetur adipisicing elit.</li>
                <li className="list-decimal">Nostrum ipsa pariatur assumenda totam odit, enim itaque? Ut, accusamus?</li>
            </ol> */}

            <section className="text-xl flex flex-col gap-4 text-slate-100">
                <p className="text-2xl">
                    Our new B-Book risk management strategy, <span className="text-white font-bold">increasing typical $/M P&L by 10-20 $/M.</span>
                </p>

                <p>
                    Avoid the pitfalls associated with the accumulation of large risk positions and resulting PnL swings by keeping 
                    risk bound to a time limited window. 
                </p>

                <p>
                    Clear risk at discrete intervals using advanced hedging techniques and predictive signals to maximise the 
                    opportunity for internalisation in the portfolio, whilst reducing the possibility of PnL variations and over-hedging.
                </p>
            </section>

            
        </section>
    </header>
}