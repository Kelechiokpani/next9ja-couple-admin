/* eslint-disable @next/next/no-img-element */
import React, {useContext, useRef} from "react";
import {classNames} from "primereact/utils";
import {LayoutContext} from "../../layout/context/layoutcontext";
import styled from "styled-components";
import {useRouter} from "next/router";
import {Toast} from "primereact/toast";
import ImageLogo from "./ImageLogo";





const Confirmation: React.FC = () => {
    const toast = useRef<any>(null);
    const router = useRouter();
    const { layoutConfig } = useContext(LayoutContext);
    const containerClassName = classNames(' flex align-items-center justify-content-center min-h-screen min-w-screen overflow-hidden', {'p-input-filled': layoutConfig.inputStyle === 'filled'});

    const { email } = router.query

    const Back =()=>{
        router.push('/login')
    }

    return (
        <div className={containerClassName}>
            <Toast ref={toast}/>
            <div className="flex flex-column align-items-center justify-content-center">
                <InnerContainer>
                    <div className="w-full surface-card py-8 px-5 sm:px-7"
                         style={{borderRadius: "inherit"}}>
                        <div className="text-center mb-5">
                            <ImageLogo/>
                            <div className="text-900 text-3xl font-bold mb-2">
                                Success!
                            </div>
                            <p className="mb-1">An email has been successfully sent to</p>
                            <p className="font-bold mb-1 text-1xl">{email}</p>
                                <p>Please check your inbox for instructions on how to reset your password</p>

                            <p onClick={Back}
                               className="text-600 font-medium justify-content-center cursor-pointer flex text-orange-500">
                                Back to Login
                            </p>

                        </div>

                    </div>
                </InnerContainer>
            </div>
        </div>
    );
};

// LoginPage.getLayout = function getLayout(page: any) {
//   return <React.Fragment>{page}</React.Fragment>;
// };

const InnerContainer = styled.div`
    border: 2px solid #633889;
  //border: 2px solid #FFC69D;
    border-radius: 3rem;
  width: 460px;
  box-shadow: rgba(17, 17, 26, 0.1) 0px 0px 16px;
  @media (max-width: 460px) {
    width: 100%;
    margin: 1rem;
    
  }
`;
export default Confirmation;
