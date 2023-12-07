import { Widget } from '@typeform/embed-react'

export default function CTAOverview () {

    return <section
        id='contact-mahi'
        className='flex flex-col justify-center gap-6 md:gap-20 snap-center h-screen text-white p-5 w-[350px] lg:w-[800px] mx-auto'
    >
        <section className='flex flex-col gap-6'>
            <h1 className='text-lg md:text-2xl text-center'>Fancy getting kitted out with industry leading risk management technologies?</h1>

            <section className='flex flex-col gap-4 self-center'>
                <Widget id="oVhu1D2V" className="min-h-[300px] sm:h-[400px] w-72 md:w-[450px] lg:w-[700px]" />
            </section>
        </section>


        <section className="flex flex-col items-center gap-1">
            <p className="self-center justify-self-end">Made with 🧡</p>
            <img src='./MAHIHLOGO.png' alt="Mahi Logo" className='w-1/2 md:w-1/4' />
            <p className='text-xs opacity-40'>*Calculations are theoretical and are not 'guaranteed'.</p>
        </section>
    </section>
}