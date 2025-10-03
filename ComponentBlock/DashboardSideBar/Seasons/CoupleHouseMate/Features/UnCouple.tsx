import React, {useRef, useState} from "react";
import {gql, useMutation, useQuery} from "@apollo/client";
import {Toast} from "primereact/toast";
import {FormikHelpers, useFormik} from "formik";
import {useRouter} from "next/router";
import {Button} from "primereact/button";
import {GET_SEASON_COUPLES} from "../../../../../components/GraphQl/Query";


const UN_COUPLE = gql`
    mutation UnCoupleHousemates($coupleId: ID!) {
        unCoupleHousemates(coupleId: $coupleId)
    }
`;



const UnCouple = ({rowData }:any)=>{
    const toast = useRef<any>(null);
    const router = useRouter();
    const {seasonId} = router.query


    const [UnCoupleHousemates, {loading, error}] = useMutation(UN_COUPLE, {
        refetchQueries: [{query: GET_SEASON_COUPLES, variables: {seasonId: seasonId,  page: 1, limit: 20}}],
        onCompleted: async (data) => {
            await toast.current.show({
                severity: 'success',
                summary: 'success',
                detail: `${data?.unCoupleHousemates}`,
                life: 10000,
            });

        },

    });




    const formik = useFormik({
        initialValues: {
            coupleId: rowData,
        },
        onSubmit: async (values) => {
            await  UnCoupleHousemates({
                variables: {coupleId: values.coupleId}
            }).then(({data}) => {
                console.log(data, 'successful');
            })
        }
    })


    return (

        <div>
            <Toast ref={toast}/>
            <div>
                <Button
                    className="bg-transparent text-orange-600 text-sm gap-1 px-1 text-sm   border-none cursor-pointer"
                    icon="pi pi-cog"
                    aria-controls="popup_menu_right" aria-haspopup
                    onClick={() => formik.handleSubmit()}
                    label={loading ? 'Please Wait' : 'disable couple'}
                />

            </div>
        </div>

    )
}


export default UnCouple