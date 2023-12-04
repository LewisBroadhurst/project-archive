import { CartesianGrid, Line, LineChart, XAxis, YAxis, Tooltip, Legend } from 'recharts'

export default function CalculationChart({handleSetShowCalculation}: {handleSetShowCalculation: any}) {

    const data = [
        // Current flow value + improved flow value
        {name: 'M1', typicalPnl: 100, improvedMahiPnl: 150}, 
        {name: 'M2', typicalPnl: 200, improvedMahiPnl: 250}, 
        {name: 'M3', typicalPnl: 300, improvedMahiPnl: 350},
        {name: 'M4', typicalPnl: 400, improvedMahiPnl: 450},
        {name: 'M5', typicalPnl: 500, improvedMahiPnl: 550},
        {name: 'M6', typicalPnl: 600, improvedMahiPnl: 650},
    ];

    return <section className='flex flex-col gap-2 items-center'>
        <LineChart 
            width={400} 
            height={400} 
            data={data} 
            className='bg-white rounded-sm flex flex-row items-center justify-center p-2 text-slate-500'
            margin={{
                top: 25,
                right: 30,
                left: 0,
                bottom: 15,
            }}
        >
            <Line type="monotone" strokeDasharray='3 3' dataKey="typicalPnl" stroke="#8884d8" dot={{ r: 2 }} activeDot={{ r: 4 }}/>
            <Line type="monotone" dataKey="improvedMahiPnl" stroke="#EA580C" dot={{ r: 2 }} activeDot={{ r: 4 }}/>
            <XAxis dataKey="name" />
            <YAxis />
            <Legend />
            <Tooltip wrapperStyle={{fontSize: 10}} />
            <CartesianGrid strokeDasharray='3 3' stroke="#ccc" className='opacity-20' />
        </LineChart>

        <button 
            type='button'
            className='text-white opacity-30'
            onClick={handleSetShowCalculation}
        >
            Reset
        </button>
    </section>
}