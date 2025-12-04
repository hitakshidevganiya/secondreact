import React, { useEffect, useState } from 'react';

function TimerFunc(props) {

    //1
    const [time, setTime] = useState(new Date())

    const tick = () => {

        setTime(new Date()) 
    }

    useEffect(() => {

        //3. componentDidMount   //5. componentDidUpdate

        const timeRef = setInterval(tick, 1000)

        //6. componentWillUnmount

        return () => {
            clearInterval(timeRef)
        }

    }, [])

    //2
    return (
        <div>
            {time.toLocaleTimeString()}
        </div>
    );
}

export default TimerFunc;