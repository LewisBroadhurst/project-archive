import React from "react";
import Typed from "typed.js";

export default function HeaderIntroduction() {

    // Create reference to store the DOM element containing the animation
    const el = React.useRef(null);

    React.useEffect(() => {
        const typed = new Typed(el.current, {
        strings: ['SI.', 'increased $/M.', 'reduced VAR.', 'a bonus from the boss?'],
        typeSpeed: 80,
        });

        return () => {
        // Destroy Typed instance during cleanup to stop animation
        typed.destroy();
        };
    }, []);


    return <header className='flex flex-col gap-10 text-white'>
        <section className="">
            <h1 className="text-4xl">We are Mahi.</h1>
            <h1 className="text-7xl">Welcome to <span ref={el} /></h1>
        </section>

        <p className="text-xl">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quaerat natus alias vel dicta dignissimos consectetur
            nostrum ipsa pariatur assumenda totam odit, enim itaque? Ut, accusamus?
        </p>
    </header>
}