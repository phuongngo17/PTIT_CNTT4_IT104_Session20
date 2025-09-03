import React, { useState } from 'react'

export default function InputLenght() {
  const [inputs, setInputs] = useState("");
  const handleChangeInput = (e:React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    const lenght = e.target.value.length;
    if (lenght > 5) {
      setInputs("độ dài của chuỗi lớn hơn 5");
    } else {
      setInputs("");
    }
  }
  return (
    <div>
        <h2>Kiểm tra độ dài chuỗi nhập vào</h2>
        <input type="text" onChange={handleChangeInput} />
        <p style={{color:"red"}}>{inputs}</p>
    </div>
  )
}
