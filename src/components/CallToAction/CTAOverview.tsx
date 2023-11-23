
export default function CTAOverview () {

    return <section className='flex flex-col justify-center gap-10 snap-center h-screen text-white p-5'>
        <h1 className='text-2xl md:text-4xl lg:text-5xl text-center'>Fancy getting kitted out with industry leading risk management technologies?</h1>

        <section className='flex flex-col gap-4 self-center'>
            <form 
                method='POST'
                action="mailto:lewis.broadhurst@mahimarkets.com"
                encType="text/plain"
                className='flex flex-col gap-2 w-[300px] md:w-[700px]'
                onSubmit={() => {}}
            >
                <div className='flex flex-col gap-1'>
                    <label 
                        htmlFor=""
                        className='w-1/2'
                    >
                        Name
                    </label>
                    <input 
                        type="text"
                        required
                        minLength={2}
                        placeholder='John Paulson'
                        className='text-lg p-4 rounded-md text-slate-800'
                    />
                </div>

                <div className='flex flex-col gap-1'>
                    <label htmlFor="">Company</label>
                    <input 
                        name="subject"
                        type="text" 
                        required
                        minLength={2}
                        placeholder='Paulson & Co.'
                        className='text-lg p-4 rounded-md text-slate-800'
                    />
                </div>

                <div className='flex flex-col gap-1'>
                    <label htmlFor="">Message</label>
                    <textarea
                        name="message"
                        required
                        minLength={10}
                        rows={5}
                        placeholder="I'd like to know more about the industry leading risk management technologies & consultancy Mahi offers."
                        className='text-lg p-4 rounded-md text-slate-800'
                    />
                </div>

                <button 
                    type='submit'
                    className='bg-white text-orange-600 p-4 rounded-md font-bold'
                >
                    Get Started
                </button>
            </form>
        </section>

        <section className="flex flex-col items-center">
            <p className="self-center justify-self-end">Made with 🧡</p>
            <img src='./MAHIHLOGO.png' alt="Mahi Logo" className='w-1/2 md:w-1/4' />
        </section>
    </section>
}