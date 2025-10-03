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
import {GET_PROFILE} from "../GraphQl/Query";
import {Toast} from "primereact/toast";
import PasswordInput from "../custorm-form/inputs/passwordInput";
import ImageLogo from "./ImageLogo";

const ADMIN_REGISTER = gql`
   mutation UserRegistration($data: createUserInput!) {
     userRegistration(data: $data) {
       message
       userId
       error
     }
   }
`;


const schema = yup.object({
    username: yup.string().required(),
    phoneNumber: yup.string().required(),
    password: yup.string().required(),
});


const inputList: Array<IFormInput> = [
    {
        name: "username",
        as: Input,
        placeholder: "User Name",
    },

    {
        name: "phoneNumber",
        as: Input,
        placeholder: "Phone Number",
    },
    {
        name: "password",
        as: PasswordInput,
        placeholder: "password",
    },
];



// Define the LoginPage component
const RegisterPage: React.FC = ( ) => {
    const toast = useRef<any>(null);
    const router = useRouter();
    const { layoutConfig } = useContext(LayoutContext);
    const containerClassName = classNames(' flex align-items-center justify-content-center min-h-screen min-w-screen overflow-hidden', {'p-input-filled': layoutConfig.inputStyle === 'filled'});
    // const containerClassName = classNames('surface-ground flex align-items-center justify-content-center min-h-screen min-w-screen overflow-hidden', {'p-input-filled': layoutConfig.inputStyle === 'filled'});


    const [UserRegistration, { loading}] = useMutation(ADMIN_REGISTER, {
        // refetchQueries: [{query: GET_PROFILE}],
        onCompleted: async (data) => {
            console.log(data, "register response")

            await toast.current.show({
                severity: 'success',
                summary: 'success',
                detail: `${data?.userRegistration?.message}`,
                // detail: `${data?.createServiceCategory}`,
                life: 10000,
            });
            // await router.push(`/verify?userId=${data?.userLogin?.userId}`)
            await router.push('/login')
            // console.log(data, "completed")
        },

    });


    const handleLogin = async (values: IFormValues) => {
        try {
            const {phoneNumber, username, password} = values;
            console.log(values, "values..")
            await UserRegistration({variables: {data: {phoneNumber, username, password}}})
                .finally(() => {
//                     console.log(data,"user data")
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
                            <span className="text-600 font-medium">Sign Up To Get Started</span>
                        </div>

                        <CustomForm
                            initialValues={{username:"", phoneNumber:"", password:""}}
                            initialSchema={schema}
                            submitButtonText={"Sign Up"}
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
export default RegisterPage;
