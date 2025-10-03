/* eslint-disable @next/next/no-img-element */
import React, {useContext, useRef} from "react";
import {classNames} from "primereact/utils";
import {LayoutContext} from "../../layout/context/layoutcontext";
import {gql, useMutation} from "@apollo/client";
import * as yup from "yup";
import CustomForm, {IFormInput, IFormValues} from "../custorm-form";
import Input from "../custorm-form/inputs/input";
import styled from "styled-components";
import {useRouter} from "next/router";
import {Toast} from "primereact/toast";
import {usePathname, useSearchParams} from "next/navigation";
import ImageLogo from "./ImageLogo";
import PasswordInput from "../custorm-form/inputs/passwordInput";

const ADMIN_RESET_PASSWORD = gql`
    mutation CompleteResetPassword($userId: ID!, $otp: String!, $password: String!) {
        completeResetPassword(userId: $userId, otp: $otp, password: $password)
    }
`;


const schema = yup.object({
    otp: yup.string().required(),
    password: yup.string().required(),
});


const inputList: Array<IFormInput> = [
    {
        name: "otp",
        as: Input,
        placeholder: "4 digit code",
        label: '4 digit code',
        options: { maxLength:4, keyfilter:"int" },
    },
    {
        label: 'Password',
        name: "password",
        as: PasswordInput,
        placeholder: "password",
    },
];




const ResetPasswordPage: React.FC = () => {
    const toast = useRef<any>(null);
    const router = useRouter();
    const { layoutConfig } = useContext(LayoutContext);
    const containerClassName = classNames(' flex align-items-center justify-content-center min-h-screen min-w-screen overflow-hidden', {'p-input-filled': layoutConfig.inputStyle === 'filled'});
    // const containerClassName = classNames('surface-ground flex align-items-center justify-content-center min-h-screen min-w-screen overflow-hidden', {'p-input-filled': layoutConfig.inputStyle === 'filled'});

    const pathname:any = usePathname()
    const searchParams = useSearchParams()

    console.log(pathname, "inviteId")
    console.log(pathname?.split("/").pop(), "id")


    const [CompleteResetPassword, { loading}] = useMutation(ADMIN_RESET_PASSWORD, {
        onCompleted: async (data) => {
            console.log(data, "reset password response")
            await toast.current.show({
                severity: 'success',
                summary: 'success',
                detail: `${data?.completeResetPassword}`,
                life: 10000,
            });
            await router.push(`/login`)
            console.log(data, "completed")
        },

    });


    const handleLogin = async (values: IFormValues) => {
        try {
            const { otp, password} = values;
            await CompleteResetPassword({variables: {
                    otp,
                    password,
                    userId:pathname?.split("/").pop(),
                }})
                .finally(() => {
                    console.log("user data")
                });
        } catch (error) {
            console.log(error, "error")

        }
    };


    return (

        <div className={containerClassName}>
            <Toast ref={toast}/>
            <div className="flex flex-column align-items-center justify-content-center">
                <InnerContainer>
                    <div className="w-full surface-card py-8 px-5 sm:px-7"
                         style={{borderRadius: "inherit"}}>
                        <div className="text-center mb-5">
                            <ImageLogo/>
                            <div className="text-900 text-1xl font-bold mb-3">
                                Welcome, To Next Najia Couple!
                            </div>
                            <span className="text-600 font-medium">Reset Password</span>
                        </div>

                        <CustomForm
                            initialValues={{userId:pathname?.split("/").pop(), otp: "", password: ""}}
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
export default ResetPasswordPage;
