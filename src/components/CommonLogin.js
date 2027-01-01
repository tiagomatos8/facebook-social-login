import React, { useState } from 'react'

function CommonLogin({ validateLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmitClick = () => {
    validateLogin(email, password);
  };

  return (
    <div className="common-login">
      <form action="javascript:void(0)">
        <input type="text" className="email" placeholder="E-mail" onChange={(event) => setEmail(event.target.value)} />
        <br />
        <input type="password" className="password" placeholder="Password" onChange={(event) => setPassword(event.target.value)} />
        <br /><br />
        <input type="submit" value="Login" onClick={handleSubmitClick} />
      </form>
    </div>
  )
}

export default CommonLogin;