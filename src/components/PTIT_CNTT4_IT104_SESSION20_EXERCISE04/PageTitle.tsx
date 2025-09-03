import React, { useEffect, useState } from 'react'

export default function PageTitle() {
    const [name, setName] = useState("");
    useEffect(() => {
        if (name) {
            document.title = `chào ${name}`
        } else {
            document.title = `Trang của tôi`
        }
            
    }, [name]);
  return (
    <div>
        <h3>Chào mừng bạn đến với trang của chúng tôi</h3>
          <input type="text" placeholder='Nhập tên của bạn' value={name} onChange={(e) => setName(e.target.value)} />
        <p>Tiêu đề trang sẽ thay đổi khi bạn nhập tên vào trường trên</p>
    </div>
  )
}
