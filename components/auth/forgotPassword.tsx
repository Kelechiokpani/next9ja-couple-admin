/* eslint-disable @next/next/no-img-element */
import React, {useContext, useRef, useState} from "react";
import {classNames} from "primereact/utils";
import {LayoutContext} from "../../layout/context/layoutcontext";
import {gql, useMutation} from "@apollo/client";
import * as yup from "yup";
import CustomForm, {IFormInput, IFormValues} from "../custorm-form";
import Input from "../custorm-form/inputs/input";
import styled from "styled-components";
import {useRouter} from "next/router";
import {GET_PROFILE} from "../GraphQl/Query";
import {Toast} from "primereact/toast";
import ImageLogo from "./ImageLogo";

const ADMIN_FORGOT_PASSWORD = gql`
    mutation ResetPassword($emailOrPhone: String!, $channel: OtpChannel!) {
        resetPassword(emailOrPhone: $emailOrPhone, channel: $channel) {
            message
            error
            userId
        }
    }
`;



const schema = yup.object({
    emailOrPhone: yup.string().required(),
});



const inputList: Array<IFormInput> = [
    {
        name: "emailOrPhone",
        as: Input,
        placeholder: "Email",
        label: 'Email',
        options: { inputMode: 'email', className:"lowercase" },
    },
];




const ForgotPasswordPage: React.FC = () => {
    const toast = useRef<any>(null);
    const router = useRouter();
    const [email, setEmail] = useState<any>('')

    const { layoutConfig } = useContext(LayoutContext);
    const containerClassName = classNames(' flex align-items-center justify-content-center min-h-screen min-w-screen overflow-hidden', {'p-input-filled': layoutConfig.inputStyle === 'filled'});

    const [ResetPassword, { loading}] = useMutation(ADMIN_FORGOT_PASSWORD, {
        onCompleted: async (data) => {
            await toast.current.show({
                severity: 'info',
                summary: 'success',
                detail: `${data?.resetPassword?.message}`,
                life: 10000,
            });
            await router.push(`/success?email=${email}`)
            // await router.push(`/verify?userId=${data?.userLogin?.userId}`)
        },

    });


    const handleLogin = async (values: IFormValues) => {
        try {
            const {emailOrPhone} = values;
            setEmail(emailOrPhone)
            await ResetPassword({variables:{ emailOrPhone, channel:"email"}})
                .finally(() => {
                    console.log("user data")
                });
        } catch (error) {
            console.log(error, "error")
        }
    };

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
                            <div className="text-900 text-1xl font-bold mb-2">
                                Forgot Password!
                            </div>
                            <p onClick={Back}
                               className="text-600 font-medium justify-content-center cursor-pointer flex text-orange-500">
                                Back to Login
                            </p>

                        </div>
                        <CustomForm
                            initialValues={{emailOrPhone: "", channel: "email"}}
                            initialSchema={schema}
                            submitButtonText={"continue"}
                            onSubmitFunction={handleLogin}
                            loading={loading}
                            formInputs={inputList}
                        />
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
export default ForgotPasswordPage;
