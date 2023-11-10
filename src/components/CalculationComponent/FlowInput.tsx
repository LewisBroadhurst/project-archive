
import React from 'react';

export default function FlowInput () {
  
    return <section className='flex flex-col items-start gap-6 text-white'>
        <h2 className="text-2xl text-white">Now, lets work out how much we can improve your flow P&L.</h2>
        
        <form className=''>
            <label>Average monthly USD flow in billions</label>

            <div className='flex flex-row items-center border-4 rounded-md text-slate-500 bg-white'>
                <input
                    type='number'
                    placeholder='e.g. 10000'
                    className='p-6 text-2xl max-w-xs focus:outline-none'
                />
                <span className='text-2xl font-bold p-6 hover:cursor-default'>Billion USD / Month</span>

                <button
                    className='p-6 text-2xl font-bold transition-all duration-300 border-l-4 hover:bg-orange-200 hover:border-orange-200'
                    onClick={() => {}}
                >
                    Calculate 💸
                </button>
            </div>
        </form>
    </section>
};
