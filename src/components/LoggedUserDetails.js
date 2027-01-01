import React from 'react'

function LoggedUserDetails({ picture, name, email }) {
  return (
    <div className='logged-user-details'>
      <div>
        <h1>Welcome</h1>
        <img src={picture} alt={name} />
        <h2>{name === '' ? '' : 'Name: '+name}</h2>
        <h3>E-mail: {email}</h3>
      </div>
    </div>
  )
}

export default LoggedUserDetails;