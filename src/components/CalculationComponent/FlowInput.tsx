
import React from 'react';

export default function FlowInput () {
  
    return <section className='flex flex-col items-start gap-2'>
        <label className='text-lg text-white'>Enter your $/Million flow</label>
        <section>
            <input
                type='number'
                placeholder='e.g. 35 $/M'
                className='border-4 rounded-l-md p-6 text-2xl'
            />
            <button
                className='p-6 text-2xl font-bold bg-white border-4 border-white text-orange-600 rounded-r-md hover:bg-orange-200 hover:border-orange-200 transition-all duration-300'
                onClick={() => {}}
            >
                GO
            </button>
        </section>
    </section>
};
