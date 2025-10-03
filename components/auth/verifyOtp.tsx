/* eslint-disable @next/next/no-img-element */
import React, {useContext, useEffect, useRef} from "react";
import {classNames, mask} from "primereact/utils";
import {LayoutContext} from "../../layout/context/layoutcontext";
import {gql, useMutation} from "@apollo/client";
import * as yup from "yup";
import CustomForm, {IFormInput, IFormValues} from "../custorm-form";
import styled from "styled-components";
import {useRouter} from "next/router";
import {Toast} from "primereact/toast";
import NumberInput from "../custorm-form/inputs/numberINput";
import Link from "next/link";


const ADMIN_VERIFY = gql`
  mutation VerifyLoginOtp($otp: String!, $userId: ID!) {
    verifyLoginOtp(otp: $otp, userId: $userId) {
      message
      error
      stage
      userId
    }
  }
`;


const schema = yup.object({
  otp: yup.string().required().max(4, 'OTP must be exactly 4 digits'),
});



const inputList: Array<IFormInput> = [
  {
    name: "otp",
    as: NumberInput,
    // as: Input,
    placeholder: "4 Digit Code",
    options:{inputId:"withoutgrouping", useGrouping:false}
  },
];



// Define the LoginPage component
const VerifyPage: React.FC = () => {
  const toast = useRef<any>(null);
  const router = useRouter();
  const { layoutConfig } = useContext(LayoutContext);
  const containerClassName = classNames('surface-ground flex align-items-center justify-content-center min-h-screen min-w-screen overflow-hidden', {'p-input-filled': layoutConfig.inputStyle === 'filled'});

  const { userId } = router.query;


  useEffect(() => {
    console.log("userId passed to otp verify:", userId);
  }, [userId]);


  const [VerifyLoginOtp, {loading}] = useMutation(ADMIN_VERIFY, {
    // refetchQueries: [{query: GET_PROFILE}],
    onCompleted: async (data) => {
      console.log(data, "verify")
      await toast.current.show({
        severity: 'success',
        summary: 'success',
        detail: `${data?.verifyLoginOtp?.message}`,
        life: 10000,
      });
      await router.push(`/login`)
    },
  });


  const handleLogin = async (values: IFormValues) => {
    try {
      // const {userId, otp} = values;
      await VerifyLoginOtp({variables: {
                        userId:values?.userId,
                        otp:values?.otp.toString()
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
                <img
                    src={`/layout/images/next1.png`}
                    alt="NextCouple logo"
                    className="mb-5 w-4rem flex-shrink-0"
                />
                <div className="text-900 text-1xl font-bold mb-3">
                  Welcome, To Next Najia Couple!
                </div>
                <span className="text-600 font-medium">Back to <Link href='/login'>Login</Link></span>
              </div>

              <CustomForm
                  initialValues={{userId: userId as any, otp: ""}}
                  initialSchema={schema}
                  submitButtonText={"Login"}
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
  border: 2px solid #FFC69D;
  border-radius: 3rem;
  width: 460px;
  box-shadow: rgba(17, 17, 26, 0.1) 0px 0px 16px;
  @media (max-width: 460px) {
    width: 100%;
    margin: 1rem;

  }
`;
export default VerifyPage;
