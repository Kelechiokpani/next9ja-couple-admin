import React from "react";
import ForgotPasswordPage from "../components/auth/forgotPassword";
import {Invitation} from "../components/auth/Invite";


const Reset = ()=>{
    return(
        <Invitation>
           <ForgotPasswordPage/>
        </Invitation>
    )
}

export default Reset