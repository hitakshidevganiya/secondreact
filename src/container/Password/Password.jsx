import React, { useState } from 'react';

function Password(props) {

    const [passShow, setPass] = useState(true);

    const passwordShow = (e) => {
        setPass(!passShow)
    }

    return (
        <div>
            <input type={passShow ? "password" : "text"} name="pass" id="pass" placeholder='Enter Password' />
            <button>
                {passShow ? <i class="fa-regular fa-eye" onClick={passwordShow}></i> : <i class="fa-regular fa-eye-slash" onClick={passwordShow}></i>}
            </button>
        </div>
    );
}

export default Password;