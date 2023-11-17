import React from 'react'
import SocialMediaRow from './SocialMediaRow'
import linkedIn from '../../assets/'

export default function CTAOverview () {

    return <section className='flex flex-col justify-center gap-10 snap-center h-screen text-white'>
        <h1 className='text-5xl text-center'>Fancy getting kitted out with industry leading risk management technologies?</h1>

        <img src={linkedIn} alt="LinkedInImage" />

        <section className='flex flex-col gap-4 self-center'>
            <form 
                action="POST"
                className='flex flex-col gap-2 w-[700px]'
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
    </section>
}