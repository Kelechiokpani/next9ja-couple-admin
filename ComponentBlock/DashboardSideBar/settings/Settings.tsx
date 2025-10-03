import {Divider} from "primereact/divider";
import React, {useRef, useState} from "react";
import {gql, useMutation, useQuery} from "@apollo/client";
import {GET_PROFILE, } from "../../../components/GraphQl/Query";
import {Wrapper} from "../Seasons/Games/Games";
import * as yup from "yup";
import CustomForm, {IFormInput, IFormValues} from "../../../components/custorm-form";
import Input from "../../../components/custorm-form/inputs/input";
import {Toast} from "primereact/toast";
import Template from "../../../components/Dialog/CustomDialog";
import Logo from "../../../public/layout/images/next1.png"
import Image from "next/image";


const UPDATE_PROFILE = gql`
    mutation UpdateUser($data: updateUserInput) {
        updateUser(data: $data)
    }
`;



const inputList: Array<IFormInput> = [
    {
        name: "username",
        as: Input,
        placeholder: "User Name",
        label: 'User Name'
    },

    {
        name: "firstName",
        as: Input,
        placeholder: "first Name",
        label: 'First Name'
    },

    {
        name: "lastName",
        as: Input,
        placeholder: "last Name",
        label: 'Last Name'
    },

];


const schema = yup.object({
    username: yup.string().required(),
    firstName: yup.string().required(),
    lastName: yup.string().required(),
});





const Settings = ()=>{
    const toast = useRef<any>(null);
    const [visible, setVisible] = useState<boolean>(false);
    const title = "Upload Profile Photo"


    const {data}: any = useQuery(GET_PROFILE, {
        // fetchPolicy: 'cache-and-network',
        fetchPolicy: 'network-only',
    })



    const [UpdateUser, { loading}] = useMutation(UPDATE_PROFILE, {
        refetchQueries: [{query: GET_PROFILE}],
        onCompleted: async (data) => {
            await toast.current.show({
                severity: 'success',
                summary: 'success',
                detail: `${data?.updateUser}`,
                life: 10000,
            });
        },
    });


    const handleLogin = async (values: IFormValues) => {
        try {
            const {firstName, lastName, profilePix, userId,  username} = values;
              await UpdateUser({
                variables: {data: {firstName, lastName, profilePix, userId, username}}})
                .finally(() => {
                    console.log(data,"user data")
                })
        } catch (error) {
            console.log(error, "error")

        }
    };

    const handleSet = () => {
        setVisible(true)
    }


    return (
        <Wrapper>
            <Toast ref={toast}/>
            <div style={{
                backgroundColor: "rgba(255,255,255,0.8)",
                backdropFilter: "blur(5px)", boxShadow: "0 25px 50px -12px rgba(0,0,0,0.25)"
            }}>
            <div
                className="p-5 border-round flex-auto xl:ml-5">
                <div className="text-900 font-bold text-lg mt-3 uppercase">Profile Setting</div>
                <Divider></Divider>

                <div className="grid">
                    <div className="col-12 md:col-4 lg:col-4  flex-auto p-fluid">

                        <div className="col-6 md:col-6">
                            <Image src={Logo} alt="photo"
                                   className="border-circle mt-3 w-15rem h-15rem bg-indigo-50 font-bold flex align-items-center justify-content-center"

                                   width={350} height={320}/>
                        </div>


                    </div>
                    <div className="col-12 md:col-8 lg:col-8 flex-auto p-fluid">
                        <div className="text-900 font-semibold text-lg mb-3">

                           <span className="text-indigo-800 font-bold capitalize">
                               <span className="text-900 font-semibold text-lg">Role: </span>
                               {data?.getUserProfile?.role}
                           </span>

                            <span className=" font-bold capitalize ml-3">
                                <span className="text-900 font-semibold text-lg mr-2">Account Verified: </span>
                                {data?.getUserProfile?.isActive === true ? (<span className="text-green-800">

                                 Verified <i className="pi pi-check-circle font-semibold"/>
                                </span>) : (<span className="text-orange-500">

                                  Not-Verified <i className="pi pi-times-circle font-semibold"/>
                                </span>)}


                            </span>

                        </div>

                        <CustomForm
                            enableReinitialize
                            initialValues={{
                                firstName: data?.getUserProfile?.firstName,
                                lastName: data?.getUserProfile?.lastName,
                                profilePix: data?.getUserProfile?.profilePix,
                                userId: data?.getUserProfile?._id,
                                username: data?.getUserProfile?.username
                            }}
                            initialSchema={schema}
                            submitButtonText={"update profile"}
                            onSubmitFunction={handleLogin}
                            loading={loading}
                            formInputs={inputList}
                        />
                    </div>

                    {/*<div className="flex flex-column align-items-center ">*/}

                </div>
            </div>

            </div>

            <Template visible={visible} setVisible={setVisible} title={title}>
            <div>Upload Profile Photo</div>

            </Template>
        </Wrapper>
    )
}

export default Settings