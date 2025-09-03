import React, { useReducer } from 'react'

export default function UserForm() {
    const initialState={
        
    }
    const [state, dispatch] = useReducer(UserForm, initialState);
    return (
        <div>
            <h1>User Information Form</h1>
            <form action="">
                <label htmlFor="">Tên:</label><br />
                <input type="text" /><br />
                <label htmlFor="">Email:</label><br />
                <input type="text" />
            </form>
        </div>
  )
}
