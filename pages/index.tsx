import React from 'react'
import RegisterPage from "../components/auth/register";
import {Invitation} from "../components/auth/Invite";
import LoginPage from "../components/auth/login";

const index =()=> {

  return (
      <Invitation>
         {/*<RegisterPage  />*/}
          <LoginPage/>
      </Invitation>
  )

}

export default index