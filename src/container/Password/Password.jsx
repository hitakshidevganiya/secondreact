import React, { useState } from 'react';

function Password(props) {

    const [pass, setPass] = useState(true)

    return (
        <div>
            <input type={pass ? 'password' : 'text'}   placeholder='Enter Password'/>
            <button onClick={() => setPass(!pass)}>
                {
                    pass ? <i class="fa-solid fa-eye"></i> :
                        <i class="fa-solid fa-eye-slash"></i>
                }

            </button>
        </div>
    );
}

export default Password;