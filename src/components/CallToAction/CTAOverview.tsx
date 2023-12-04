import { Widget } from '@typeform/embed-react'

export default function CTAOverview () {

    return <section className='flex flex-col justify-center gap-6 md:gap-20 snap-center h-screen text-white p-5'>
        <section className='flex flex-col gap-6'>
            <h1 className='text-2xl text-center'>Fancy getting kitted out with industry leading risk management technologies?</h1>

            <section className='flex flex-col gap-4 self-center'>
                <Widget id="oVhu1D2V" className="h-[400px] w-[700px]" />
            </section>
        </section>


        <section className="flex flex-col items-center">
            <p className="self-center justify-self-end">Made with 🧡</p>
            <img src='./MAHIHLOGO.png' alt="Mahi Logo" className='w-1/2 md:w-1/4' />
        </section>
    </section>
}