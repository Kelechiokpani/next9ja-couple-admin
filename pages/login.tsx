import LoginPage from "../components/auth/login";
import React from "react";
import {Invitation} from "../components/auth/Invite";


const Login = ()=>{
    return(
        <Invitation>
            <LoginPage  />
        </Invitation>
    )
}

export default Login