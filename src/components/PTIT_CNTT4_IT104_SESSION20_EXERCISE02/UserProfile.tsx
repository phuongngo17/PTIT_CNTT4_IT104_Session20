import React, { useState } from 'react'

export default function UserProfile() {
    const [information, setInformation] = useState({name:"",email:""});
    const handleSubmit = (e:React.FormEvent<HTMLFormElement>) => {
      e.preventDefault()
  }
  const handleChange = (e:React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setInformation(prev => ({ ...prev, [name]: value }));
  }
  return (
    <div>
        <form action="" onSubmit={handleSubmit}>
        <input type="text" placeholder='nhập tên' name='name' onChange={handleChange} /><br />
        <input type="text" placeholder='nhập email' name='email' onChange={handleChange} /><br />
            <button style={{background:"green", color:"white"}}>Gửi</button>
      </form>
    </div>
  )
}
