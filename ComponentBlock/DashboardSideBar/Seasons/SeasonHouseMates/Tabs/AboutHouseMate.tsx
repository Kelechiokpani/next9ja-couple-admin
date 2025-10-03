import {Tag} from "primereact/tag";
import {gql, useMutation, useQuery} from "@apollo/client";
import {
    GET_SINGLE_HOUSE_MATE,
    GET_SINGLE_HOUSE_MATE_VOTE
} from "../../../../../components/GraphQl/Query";
import React, {useRef, useState} from "react";
import {sortOptions} from "../SeasonHouseMates";
import * as yup from "yup";
import CustomForm, {IFormInput, IFormValues} from "../../../../../components/custorm-form";
import EnumDropdown from "../../../../../components/custorm-form/CustomInput/EnumDropdown";
import {FormikHelpers} from "formik";
import Template from "../../../../../components/Dialog/CustomDialog";
import {Button} from "primereact/button";
import {Toast} from "primereact/toast";
import {useRouter} from "next/router";
import ErrorPage from "../../../../../components/Utility/ErrorPage";
import RoundSpinner from "../../../../../components/Utility/RoundSpinner";
import HouseMatePhotos from "./HouseMatePhotos";




const UPDATE_HOUSE_MATE_STATUS = gql`
    mutation UpdateHousemateEvictionStatus($housemateId: ID!, $status: IHousemateStatusEnum) {
        updateHousemateEvictionStatus(housemateId: $housemateId, status: $status)
    }
`;

const schema = yup.object({
    status: yup.string().required(),
});


const inputList: Array<IFormInput> = [
    {
        label:"Housemate Status",
        name: "status",
        as: EnumDropdown,
        placeholder: "status",
        options: sortOptions
    },

];


const AboutHouseMate = ({mateId, seasonId}:any)=>{
    const [visible, setVisible] = useState<boolean>(false);
    const title = "Update House Mate Status"
    const router = useRouter();
    const toast = useRef<any>(null);
    const [sortKey, setSortKey] = useState('normal');


    const {data, loading, error}: any = useQuery(GET_SINGLE_HOUSE_MATE, {
        // fetchPolicy: 'cache-and-network',
        fetchPolicy: 'network-only',
        variables: {housemateId: mateId}
    })


    const {data:votes}: any = useQuery(GET_SINGLE_HOUSE_MATE_VOTE, {
        // fetchPolicy: 'cache-and-network',
        fetchPolicy: 'network-only',
        variables: {housemateId: mateId, seasonId:seasonId}
    })



    const handleSet = () => {
        setVisible(true)
    }

    const [UpdateHousemateEvictionStatus, { data:Data, loading:Loading}] = useMutation(UPDATE_HOUSE_MATE_STATUS, {
        refetchQueries: [{query: GET_SINGLE_HOUSE_MATE, variables:{housemateId:mateId}}],
        onCompleted: async (data) => {
            console.log(data, "status")
            await toast.current.show({
                severity: 'success',
                summary: 'success',
                detail: `${data?.updateHousemateEvictionStatus}`,
                life: 110000,
            });
            setVisible(false)
        },
    });


    const handleSubmit = async (payload: IFormValues, helpers: FormikHelpers<IFormValues>) => {
        UpdateHousemateEvictionStatus({variables: {
                status: payload.status,
                housemateId: payload.housemateId || mateId
            }})
            .then((data) => {
                console.log(data, "......then")
            }).catch((error) => {
            console.log(error)
        })
    };


    return (

        <div>
            {loading ? ( <RoundSpinner /> ) : error ? ( <ErrorPage Error={error} /> ) : (
                <div
                    className="  border-none  justify-content-center md:justify-content-end bg-no-repeat bg-cover md:bg-contain">
                    <Toast ref={toast}/>
                    <div className="bg-white capitalize">
                        <div className="p-4">

                            <div className="flex justify-content-between ">

                                <div>
                                    <div className="font-bold text-2xl  mb-3 capitalize text-purple-800"> HouseMate Profile</div>
                                    <div className="text-900 mb-5"> Next Najia Couple House Mate</div>
                                </div>

                                <Button icon="pi pi-credit-card" className="text-xs p-3  h-full" label="Update Status"
                                        onClick={handleSet}
                                />


                            </div>
                            <div className="grid">
                                <div className="col-12 md:col-7">
                                    <ul className="list-none p-0 m-0 border-top-1 border-300">
                                        <li className="flex align-items-center py-3 px-2 flex-wrap surface-ground">
                                            <div className="text-900 w-full md:w-2 font-bold">Name:</div>
                                            <div
                                                className="text-900 w-full md:w-10">{data?.getHousemateById?.firstName} {data?.getHousemateById?.lastName}</div>
                                        </li>
                                        <li className="flex align-items-center py-3 px-2 flex-wrap ">
                                            <div className="text-900 w-full md:w-2 font-bold">Email:</div>
                                            <div className="text-900 w-full md:w-10">{data?.getHousemateById?.email} </div>
                                        </li>
                                        <li className="flex align-items-center py-3 px-2 flex-wrap ">
                                            <div className="text-900 w-full md:w-2 font-bold">Phone:</div>
                                            <div className="text-900 w-full md:w-10">{data?.getHousemateById?.phoneNumber} </div>
                                        </li>


                                        <li className="flex align-items-center py-3 px-2 flex-wrap surface-ground">
                                            <div className="text-900 w-full md:w-2 font-bold">Vote:
                                            </div>
                                            <div
                                                className="text-900 w-full md:w-10">{votes?.getSingleHousemateVotes?.totalVotes}</div>
                                        </li>

                                        <li className="flex align-items-center py-3 px-2 flex-wrap">
                                            <div className="text-900 w-full md:w-2 font-bold">Socials:</div>

                                            <div className="text-900 w-full md:w-12 p-3">
                                                {data?.getHousemateById?.socials.map((media: any, index: any) => (
                                                    <Tag key={index} className="mr-2 bg-orange-200 text-900"
                                                         value={media.url} rounded/>
                                                ))}
                                            </div>


                                        </li>

                                        <li className="flex align-items-center py-3 px-2 flex-wrap surface-ground">
                                            <div className="text-900 w-full md:w-2 font-bold">Status:
                                            </div>
                                            <div className="text-900 w-full md:w-10 uppercase font-bold">{data?.getHousemateById?.status}</div>
                                        </li>


                                        <li className="flex align-items-center py-3 px-2 flex-wrap ">
                                            <div className="text-900 w-full md:w-2 font-bold">Bio:</div>
                                            <div
                                                className="text-900 w-full md:w-10 line-height-3">{data?.getHousemateById?.description}.
                                            </div>
                                        </li>
                                    </ul>
                                </div>
                                <div className="col-12 md:col-5">
                                    <HouseMatePhotos mateId={mateId}/>
                                </div>

                            </div>


                        </div>
                    </div>


                    <Template visible={visible} setVisible={setVisible} title={title}>
                        <div>
                            <div className="font-medium text-sm text-900 mb-3">
                                Update the status of a TV show housemate with options such as
                                <br/>
                                In Housemate, Evicted, Up For Eviction, and Winner
                            </div>
                            <CustomForm
                                enableReinitialize
                                initialValues={{status: "", housemateId: mateId}}
                                initialSchema={schema}
                                submitButtonText={"update"}
                                onSubmitFunction={handleSubmit}
                                loading={Loading}
                                formInputs={inputList}
                            />
                        </div>
                    </Template>
                </div>

            )}
        </div>


    )
}

export default AboutHouseMate