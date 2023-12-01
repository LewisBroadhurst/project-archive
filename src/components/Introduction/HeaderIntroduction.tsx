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


    return <header className='flex flex-col justify-center gap-12 snap-center h-screen text-white p-6 md:gap-20 xl:p-0'>
        <section className="flex flex-col gap-2">
            <img src='./MAHIHLOGO.png' alt="Mahi Logo" className='w-40 md:w-60' />
            <h1 className="text-3xl flex flex-row flex-wrap items-baseline gap-2 md:gap-4 md:text-6xl">Introducing <span ref={siStrings} /></h1>
        </section>

        <section className="flex flex-col gap-6">
            <section className="flex flex-col gap-1">
                <h2 className="text-2xl md:text-3xl text-white">Systematic Internalistion</h2>
                <span className="text-sm italic">Risk Management Strategy</span>
            </section>

            <div className="h-[2px] rounded-sm bg-white"></div>

            <section className="text-md flex flex-col gap-4 text-slate-100 md:text-xl">
                <p>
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