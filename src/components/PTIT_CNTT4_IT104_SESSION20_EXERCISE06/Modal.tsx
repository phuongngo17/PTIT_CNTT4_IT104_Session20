import React, { useEffect, useRef, useState } from 'react'

export default function Modal() {
    const [isOpen, setIsOpen] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (isOpen && inputRef.current) {
            inputRef.current.focus();
        }
    }, [isOpen]);

    return (
        <div>
            <h1>Ứng dụng React với Modal và Forcus Input </h1>
            <button onClick={() => setIsOpen(true)}>Mở Modal</button>
            
            {isOpen && (
                <div className="modal">
                    <input ref={inputRef} type="text" placeholder="Nhập tên người dùng" /><br />
                    <button onClick={() => setIsOpen(false)}>Đóng Modal</button>
                </div>
            )}
        </div>
    );
}
