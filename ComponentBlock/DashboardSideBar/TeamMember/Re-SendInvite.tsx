import React, {useRef, useState} from "react";
import {gql, useMutation, useQuery} from "@apollo/client";
import {Toast} from "primereact/toast";
import {FormikHelpers, useFormik} from "formik";
import {useRouter} from "next/router";
import {GET_INVITED_MEMBERS} from "../../../components/GraphQl/Query";
import {Button} from "primereact/button";


const RE_SEND_INVITE = gql`
    mutation ResendInvite($inviteId: String) {
        resendInvite(inviteId: $inviteId)
    }
`;






const ResendInvite = ({rowData }:any)=>{
    const toast = useRef<any>(null);
    const router = useRouter();

    const [ResendInvite, {loading, error}] = useMutation(RE_SEND_INVITE, {
        refetchQueries: [{query: GET_INVITED_MEMBERS}],
        onCompleted: async (data) => {
            await toast.current.show({
                severity: 'success',
                summary: 'success',
                detail: `${data?.resendInvite}`,
                life: 10000,
            });

        },

    });




    const formik = useFormik({
        initialValues: {
            inviteId: rowData?._id,
        },
        onSubmit: async (values) => {
                await ResendInvite({
                    variables: {inviteId: values?.inviteId,}
                }).then(({data}) => {
                    console.log(data, 'successful');
                })
            }
    });


    return (

        <div>
            <Toast ref={toast}/>
            <div>
                <Button
                    className="bg-transparent text-orange-600 text-sm gap-1 px-1 text-sm   border-none cursor-pointer"
                    icon="pi pi-cog"
                    aria-controls="popup_menu_right" aria-haspopup
                    onClick={() => formik.handleSubmit()}
                    label={loading ? 'Please Wait' : 'Resend Invitation'}
                />

            </div>
        </div>

    )
}


export default ResendInvite