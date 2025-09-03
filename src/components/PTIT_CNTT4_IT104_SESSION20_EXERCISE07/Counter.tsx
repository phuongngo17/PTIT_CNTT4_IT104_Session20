import React, { useReducer } from 'react'
const counterFn = (state: any, action: any) => {
    switch (action) {
        case "increment":
            return state + 1;
        case "decrement":
            return state - 1;
        default:
            return state;
    }
}
export default function Counter() {
 
    const [state, dispatch] = useReducer(counterFn, 0);
  return (
      <div>
          <h1>Số đếm: {state}</h1>
          <div>
              <button onClick={() => dispatch("increment")} >Tăng</button>
              <button onClick={() => dispatch("decrement")}>Giảm</button>
          </div>
      </div>
  )
}
