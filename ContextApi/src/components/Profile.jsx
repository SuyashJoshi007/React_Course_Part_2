import React from 'react'
import UserContext from '../context/UserContext'
import { useContext } from 'react'

function Profile() {
    const {user}=useContext(UserContext);

  if(!user){
    return <h2>Please login to view profile</h2>
  }
    return (
    <div>
        <h2>Welcome : {user.username}</h2>
    </div>
    )
}

export default Profile
