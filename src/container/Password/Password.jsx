import React, { useState } from 'react';

function Password(props) {

    const [passShow, setPass] = useState(true);

    const passwordShow = () => {
        setPass(!passShow)
    }

    return (
        <div>
            <input type={passShow ? "password" : "text"} name="pass" id="pass" placeholder='Enter Password' />
            <a href="#">
                {passShow ? <i class="fa-regular fa-eye" onClick={passwordShow}></i> : <i class="fa-regular fa-eye-slash" onClick={passwordShow}></i>}
            </a>
        </div>
    );
}

export default Password;