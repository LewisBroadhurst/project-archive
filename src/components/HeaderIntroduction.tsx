import React from "react";
import Typed from "typed.js";

export default function HeaderIntroduction() {

    const siStrings = React.useRef(null);

    React.useEffect(() => {
        const typed = new Typed(siStrings.current, {
            strings: ['SI.', 'increased $/M.', 'reduced VAR.', 'a bonus from the boss?', 'SI.'],
            typeSpeed: 80,
        });

        return () => {
            // Destroy Typed instance during cleanup to stop animation
            typed.destroy();
        };
    }, []);


    return <header className='flex flex-col gap-20 text-white'>
        <section className="">
            <h1 className="text-4xl">We are Mahi.</h1>
            <h1 className="text-7xl flex flex-row flex-wrap items-baseline gap-4">Welcome to <span ref={siStrings} /></h1>
        </section>

        <section>
            <h2 className="text-3xl text-white">SI (Systematic Internalistion)</h2>
            <p className="text-xl text-slate-100">
                Our proprietary risk reducing strategy, shown to increase typical $/M by 55%.
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Quaerat natus alias vel dicta dignissimos consectetur
                nostrum ipsa pariatur assumenda totam odit, enim itaque? Ut, accusamus?
            </p>
        </section>
    </header>
}