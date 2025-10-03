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

const ADMIN_LOGIN = gql`
  mutation UserLogin($data: ILogin!) {
    userLogin(data: $data) {
      message
      error
    }
  }
`;


const schema = yup.object({
  usernameOrPhoneNumber: yup.string().required(),
  password: yup.string().required(),
});


const inputList: Array<IFormInput> = [
  {
    name: "usernameOrPhoneNumber",
    as: Input,
    placeholder: "email or username",
    options: { inputMode: 'email', className:"lowercase" },
    label: 'Email'
  },

  {
    label: 'Password',
    name: "password",
    as: PasswordInput,
    placeholder: "password",
    options: { className: 'w-full md:w-64 lg:w-96 mb-6 ', feedback: false, },
  },
];




const LoginPage: React.FC = () => {
  const toast = useRef<any>(null);
  const router = useRouter();
  const { layoutConfig } = useContext(LayoutContext);
  const containerClassName = classNames(' flex align-items-center justify-content-center min-h-screen min-w-screen overflow-hidden', {'p-input-filled': layoutConfig.inputStyle === 'filled'});

  const [UserLogin, { loading}] = useMutation(ADMIN_LOGIN, {
    onCompleted: async (data) => {
       toast.current.show({
        severity: 'success',
        summary: 'success',
        detail: `${data?.userLogin?.message}`,
        life: 10000,
      });
      const redirectPath = localStorage.getItem('redirectPath') || '/dashboard';
      localStorage.removeItem('redirectPath');
     await router.push(redirectPath);
      // console.log(data, "completed")
      // await router.push(`/verify?userId=${data?.userLogin?.userId}`)
    },

  });


  const handleLogin = async (values: IFormValues) => {
    try {
      const {usernameOrPhoneNumber, password} = values;
         await UserLogin({variables: {data: {usernameOrPhoneNumber, password}}})
          .finally(() => {
            console.log("user data")
      });
    } catch (error) {
      console.log(error, "error")
    }
  };


  const ResetPassword =()=>{
   router.push('/forgotPassword')
  }


  return (

      <div className={containerClassName}>
        <Toast ref={toast}/>
        <div className=" flex flex-column align-items-center justify-content-center">
          <InnerContainer>
            <div className="w-full surface-card py-6 px-5 sm:px-7"
                 style={{borderRadius: "inherit"}}>
              <div className="text-center">
                <ImageLogo/>
                <div className="text-900 text-1xl font-bold mb-3">
                  Welcome, To Next Najia Couple!
                </div>
                <span className="text-600 font-medium">Login to continue</span>
              </div>

              <CustomForm
                  initialValues={{usernameOrPhoneNumber: "", password: ""}}
                  initialSchema={schema}
                  submitButtonText={"Login"}
                  onSubmitFunction={handleLogin}
                  loading={loading}
                  formInputs={inputList}
              />
              <p onClick={ResetPassword} className="text-600 font-medium justify-content-center cursor-pointer flex mt-2 text-orange-500">Click here to reset password</p>

            </div>

          </InnerContainer>

        </div>

      </div>
  );
};



const InnerContainer = styled.div`
  border: 2px solid #633889;
  border-radius: 3rem;
  width: 460px;
  box-shadow: rgba(17, 17, 26, 0.1) 0px 0px 16px;
  @media (max-width: 460px) {
    width: 100%;
    margin: 1rem;
  }
`;

export default LoginPage;
