
import testing from "../../public/layout/images/SideImg.png"
import Image from 'next/image'
import styled from "styled-components";
import React, {useRef} from "react";
import {useRouter} from "next/router";
import {gql, useMutation} from "@apollo/client";
import * as yup from "yup";
import CustomForm, {IFormInput, IFormValues} from "../custorm-form";
import Input from "../custorm-form/inputs/input";
import {Toast} from "primereact/toast";
import {usePathname, useSearchParams} from "next/navigation";
import PasswordInput from "../custorm-form/inputs/passwordInput";




const COMPLETE_INVITATION = gql`
    mutation CompleteInvite($data: ICompleteInvite!) {
        completeInvite(data: $data)
    }
`;


const schema = yup.object({
    firstName: yup.string().required(),
    lastName: yup.string().required(),
    // username: yup.string().required(),
    username: yup.string().email('Invalid email format').required('Email is required'),
    phoneNumber: yup.string().required(),
    password: yup.string().required(),
});


const inputList: Array<IFormInput> = [
    {
        label: 'FirstName',
        name: "firstName",
        as: Input,
        placeholder: "firstName",
        options: { className: 'w-full md:w-64 lg:w-96 ' },
    },
    {
        label: 'LastName',
        name: "lastName",
        as: Input,
        placeholder: "lastName",
        options: { className: 'w-full md:w-64 lg:w-96' },
    },
    {
        label: 'Email',
        name: "username",
        as: Input,
        placeholder: "email",
        options: { className: 'w-full md:w-64 lg:w-96 ' },
    },
    {
        label: 'Password',
        name: "password",
        as: PasswordInput,
        placeholder: "password",
        options: { className: 'w-full md:w-64 lg:w-96' },
    },
    {
        label: 'Phone Number',
        name: "phoneNumber",
        as: Input,
        placeholder: "phoneNumber",
        options: { className: 'w-full md:w-64 lg:w-96' },
    },
    // {
    //     label: '4 digit code',
    //     name: "otp",
    //     as: Input,
    //     placeholder: "4 digit code",
    //     options: { className: 'w-full md:w-64 lg:w-96 mb-3', maxLength:4, keyfilter:"int" },
    // },

];





const Invite = ()=>{
    const toast = useRef<any>(null);
    const router = useRouter();

    const pathname:any = usePathname()
    const searchParams = useSearchParams()

    // console.log(pathname, "inviteId")
    // console.log(pathname?.split("/").pop(), "id")

    const ID = pathname?.split("/").pop();
    const OTP = searchParams.get('otp');

    const [UserLogin, { loading}] = useMutation(COMPLETE_INVITATION, {
        onCompleted: async (data) => {
            await toast.current.show({
                severity: 'success',
                summary: 'success',
                detail: `${data?.completeInvite}`,
                life: 10000,
            });
            await router.push(`/login`)
            // await router.push(`/verify?userId=${data?.userLogin?.userId}`)
            console.log(data, "completed")
        },

    });


    const handleLogin = async (values: IFormValues) => {
        try {
            const {firstName, lastName, phoneNumber,username,password} = values;
            await UserLogin({variables: {data: {firstName, lastName, phoneNumber, username, password, otp:OTP, inviteId:ID}}})
                .finally(() => {
                    console.log("user data")
                });
        } catch (error) {
            console.log(error, "error")

        }
    };


    return (
        <Invitation>
            <Toast ref={toast}/>
            <div className=" px-4 md:px-6 lg:px-7">
                <div className="flex flex-wrap">
                    <div className="w-12 lg:w-6 p-4">
                        <h1 className="text-3xl font-bold  mt-0 mb-3">Join Our Next Event</h1>
                        <p className="text-1xl  mt-0 mb-5">Explore exciting opportunities and connect with
                            like-minded individuals at our upcoming event. Whether you are looking to network, learn, or simply
                            have a good time, there is something here for everyone.</p>
                        <div className="lg:p-3">
                            <CustomForm
                                initialValues={{firstName: "", lastName: "", otp:OTP, phoneNumber: "", username: "", password:"", inviteId:ID}}
                                initialSchema={schema}
                                submitButtonText={"Continue"}
                                onSubmitFunction={handleLogin}
                                loading={loading}
                                formInputs={inputList}
                            />
                        </div>
                    </div>
                    <div className="bg lg:mt-9 hidden  lg:block w-12 lg:w-6 text-center  overflow-hidden">
                        {/*<img src="/demo/images/blocks/hero/hero-illustration.svg" alt="Image" className="w-full lg:w-auto" />*/}
                        <Image src={testing} alt="Image" width={480} className="lg:mt-9"/>
                    </div>
                </div>
            </div>
        </Invitation>
    )
}


export const Invitation = styled.div`
    background-image: url('/layout/images/DesktopBg.png');
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    
    .bg{
        margin-top:10rem
    }
`
export default Invite