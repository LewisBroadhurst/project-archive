import LogoContainer from "./LogoContainer";

export default function MahiProductsContainer() {

    return <section className="flex flex-col justify-center items-center text-center gap-4">

    {/* Mahi Products */}

    <h2 className="text-lg opacity-60">
        We have a range of tools that allow us to implement our Risk Management Strategies, 
        analyse incoming flow, query incoming and stored data, and much more.
    </h2>

    <section className="flex flex-row gap-10">
        <LogoContainer src="./compass.png" alt="Compass" className='w-24' imgClassName='w-24' />
        
        <LogoContainer src="./echo.png" alt="Echo" className='w-24' imgClassName='w-14' />

        <LogoContainer src="./pulse.png" alt="Pulse" className='w-24' imgClassName='w-16' />
    </section>

</section>
}