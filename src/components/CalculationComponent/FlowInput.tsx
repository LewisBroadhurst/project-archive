
import React from 'react';


export default function FlowInput () {
  
    return <section className='flex flex-col gap-2'>
        <label className='text-lg text-white'>Enter your $/Million flow</label>
        <input
            type='number'
            placeholder='e.g. 35 $/M'
            className='border-4 rounded-md p-6 text-4xl'
        />
    </section>
};
