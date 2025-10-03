import React from "react";
import {Invitation} from "../components/auth/Invite";
import Confirmation from "../components/auth/Confirmation";


const Success = ()=>{
    return(
        <Invitation>
            <Confirmation/>
        </Invitation>
    )
}

export default Success