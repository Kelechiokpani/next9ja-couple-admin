import React, {useRef, useState} from "react";
import {gql, useMutation, useQuery} from "@apollo/client";
import {Toast} from "primereact/toast";
import {useFormik} from "formik";
import {useRouter} from "next/router";
import {Dropdown} from "primereact/dropdown";
import {Button} from "primereact/button";
import {GET_SEASON_COUPLES, GET_SEASON_HOUSEMATES} from "../../../../../components/GraphQl/Query";



const NEW_COUPLE = gql`
    mutation CoupleHousemates($seasonId: ID!, $housemateId2: ID!, $housemateId1: ID!) {
        coupleHousemates(seasonId: $seasonId, housemateId2: $housemateId2, housemateId1: $housemateId1)
    }
`;




const AddCouples = ({setVisibleRight, title}:any)=>{
    const toast = useRef<any>(null);
    const router = useRouter();

    const [couple1, setCouple1] = useState('')
    const [couple2, setCouple2]= useState('')
    const {seasonId} = router.query

    const [CoupleHousemates, {loading, error}] = useMutation(NEW_COUPLE, {
        refetchQueries: [{query: GET_SEASON_COUPLES, variables: {seasonId: seasonId}}],
        onCompleted: async (data) => {
            await toast.current.show({
                severity: 'success',
                summary: 'success',
                detail: `${data?.coupleHousemates}`,
                life: 10000,
            });
            setVisibleRight(false)
        },

    });



    const {data}: any = useQuery(GET_SEASON_HOUSEMATES, {
        // fetchPolicy: 'cache-and-network',
        fetchPolicy: 'network-only',
        variables: {seasonId: seasonId, status: "in_housemate",  page: 1, limit: 20}
    })



    const formik = useFormik({
        initialValues: {
            seasonId: seasonId,
            housemateId2: "",
            housemateId1: ""
        },
        onSubmit: async (values) => {
            if (!values.housemateId1 || !values.housemateId2) {
                toast.current.show({
                    severity: 'info',
                    summary: 'Validation Error',
                    detail: "Please fill in all required fields",
                    life: 1000,
                });
                return;
            }
            await CoupleHousemates({
                variables: {
                    seasonId: seasonId,
                    housemateId2: values.housemateId2,
                    housemateId1: values.housemateId1
                },
            })
        }
    });


    const housemateTemplate = (option: any) => {
        return (
            <div>
                {option.firstName} {option.lastName}
            </div>
        );
    };

    const housemates = data?.getAllSeasonsHousemates || [];
    const filteredHousematesForHousemate1 = housemates.filter((housemate:any) => housemate._id !== formik.values.housemateId2);
    const filteredHousematesForHousemate2 = housemates.filter((housemate:any) => housemate._id !== formik.values.housemateId1);

    return (
        <div className='p-4' style={{
            backgroundColor: "rgba(138,137,137,0.39)",
            // backgroundColor: "rgba(203,175,239,0.38)",
            borderRadius:"1rem",
            backdropFilter: "blur(9px)",
            boxShadow: "0 25px 50px -12px rgba(0,0,0,0.25)",

        }}>
            <Toast ref={toast}/>
            <div className="text-900 font-bold text-900 text-2xl mb-6">New Couple
                <i className="pi pi-user-edit ml-2 mt-2 text-orange-500" style={{fontSize: '2rem'}}></i>
            </div>
            <div className="grid formgrid p-fluid">
                <div className="field mb-4 col-12 md:col-12">
                    <label htmlFor="role" className="font-bold text-900">Housemate 1</label>

                    <Dropdown
                        type="text"
                        id="housemateId1"
                        name="housemateId1"
                        // optionLabel={"firstName"}
                        itemTemplate={housemateTemplate}
                        options={filteredHousematesForHousemate1}
                        value={formik.values.housemateId1}
                        onChange={(e: any) => {
                            formik.setFieldValue('housemateId1', e.value._id);
                            setCouple1(`${e.value.firstName} ${e.value.lastName}`);
                            formik.setFieldValue('housemateId2', '');
                        }}
                        placeholder={couple1 || "Select House Mate One"}
                        onBlur={formik.handleBlur}
                        className="w-full  p-1"
                    />

                </div>

                <div className="field mb-4 col-12 md:col-12">
                    <label htmlFor="role" className="font-bold text-900">Housemate 2</label>

                    <Dropdown
                        type="text"
                        id="housemateId2"
                        name="housemateId2"
                        // optionLabel={"firstName"}
                        itemTemplate={housemateTemplate}
                        options={filteredHousematesForHousemate2}
                        value={formik.values.housemateId2}
                        onChange={(e: any) => {
                            formik.setFieldValue('housemateId2', e.value._id);
                            setCouple2(`${e.value.firstName} ${e.value.lastName}`);
                            formik.setFieldValue('housemateId1', formik.values.housemateId1);
                        }}
                        placeholder={couple2 || "Select House Mate Two"}
                        onBlur={formik.handleBlur}
                        className="w-full  p-1"
                    />

                </div>


                <div className="col-12 flex justify-content-end">
                    <Button type="button"
                            onClick={() => formik.handleSubmit()}
                            label={loading ? 'Please Wait' : 'Join Couple'}
                            icon="pi pi-cloud-upload"
                            className="w-auto mt-3  border-none"
                    />
                </div>

            </div>

        </div>

    )
}


export default AddCouples