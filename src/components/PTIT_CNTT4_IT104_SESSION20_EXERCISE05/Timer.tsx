import React, { useEffect, useState } from 'react'

export default function Timer() {
    const [count, setCount] = useState(0);
    useEffect(() => {
        const initialState = setInterval(() => {
            setCount(prev => prev + 1);
        }, 1000);
        return () => {
            clearInterval(initialState);
            console.log("timer đếm bộ nhớ xong");
            
        }
    }, []);
  return (
    <div>
          <h2>Bộ đếm thời gian</h2>
          <p>giá trị hiện tại:{count}</p>
    </div>
  )
}
