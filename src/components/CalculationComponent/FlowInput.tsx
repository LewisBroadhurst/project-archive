
import React from 'react';


export default function FlowInput () {
  
    return <section className='flex flex-col gap-2'>
        <label>Enter your $/Million flow</label>
        <input
            placeholder='35$/M'
            className='border-2 rounded-md p-2'
        />
    </section>
};
