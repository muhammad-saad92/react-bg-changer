import {useState} from 'react';

function App() {
  const [background, setBackground] = useState('red');
  return(
    <div className='w-full h-screen' style={{backgroundColor: background}}>
      <div className='flex p-4 bg-black gap-2 justify-center' >
        <button className='bg-red-500 border-none px-8 py-2' onClick={() => setBackground('red')}>Red</button>
        <button className='bg-orange-500 border-none px-8 py-2'  onClick={() => setBackground('orange')}>Orange</button>
        <button className='bg-purple-500 border-none px-8 py-2'  onClick={() => setBackground('purple')}>Purple</button>
        <button className='bg-yellow-500 border-none px-8 py-2' onClick={() => setBackground('yellow')}>Yellow</button>
        <button className='bg-lime-500 border-none px-8 py-2' onClick={() => setBackground('lime')}>Lime</button>
        <button className='bg-green-500 border-none px-8 py-2' onClick={() => setBackground('green')}>Green</button>
        <button className='bg-pink-500 border-none px-8 py-2' onClick={() => setBackground('pink')}>Pink</button>
        <button className='bg-teal-500 border-none px-8 py-2' onClick={() => setBackground('teal')}>Teal</button>
        <button className='bg-cyan-500 border-none px-8 py-2' onClick={() => setBackground('cyan')}>Cyan</button>
      </div>
    </div>
  )
}

export default App
