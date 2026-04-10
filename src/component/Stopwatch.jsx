import React, { useRef, useState } from 'react'

const Stopwatch = () => {
    const [time, setTime] = useState(0);
    const [isRunning, setIsRunning] = useState(false);
    const intervalRef = useRef(null);


    const start = () => {
        if (!isRunning) {
            intervalRef.current = setInterval(() => {
                setTime((prev) => {
                    return prev + 1;
                });
            }, 1000);
        }
        setIsRunning(true);
    }

    const stop = () => {
        if (isRunning) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
        }
        setIsRunning(false);

    }

    const restart = () => {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
        setTime(0);
        setIsRunning(false);
    }



    return (
        <>
            <div className='text-center max-w-lg mx-auto pt-5'>
                <div className="bg-gray-800 text-white p-10 rounded-3xl shadow-2xl text-center w-80">

                    <h1 className="text-2xl font-bold mb-6 tracking-wide">⏱️ Stopwatch</h1>

                    <div id="display" className="text-4xl font-mono mb-8">
                        {time}
                    </div>

                    <div className="flex justify-between gap-3">
                        <button
                            className="flex-1 bg-green-500 hover:bg-green-600 py-2 rounded-xl font-semibold"
                            onClick={start}
                        >
                            Start
                        </button>

                        <button
                            onClick={stop}
                            className="flex-1 bg-yellow-500 hover:bg-yellow-600 py-2 rounded-xl font-semibold">
                            Stop
                        </button>

                        <button
                            onClick={restart}
                            className="flex-1 bg-red-500 hover:bg-red-600 py-2 rounded-xl font-semibold">
                            Restart
                        </button>
                    </div>

                </div>
            </div>
        </>
    )
}

export default Stopwatch