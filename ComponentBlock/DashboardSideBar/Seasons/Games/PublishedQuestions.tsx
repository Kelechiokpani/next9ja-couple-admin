import {gql, useMutation, useQuery} from "@apollo/client";
import React, {useRef, useState} from "react";
import {Paginator} from "primereact/paginator";
import {useRouter} from "next/router";
import ErrorPage from "../../../../components/Utility/ErrorPage";
import RoundSpinner from "../../../../components/Utility/RoundSpinner";
import {formatNaira} from "../../../../components/Utility/formtter";
import {GiAbstract019} from "react-icons/gi";



export const GET_PUBLISHED_QUESTIONS = gql`
    query GetPublishedQuestionsDashboard($seasonId: ID!) {
        getPublishedQuestionsDashboard(seasonId: $seasonId) {
            _id
            question
            options
            amount
            published
            endDate
            startDate
            updatedAt
            createdAt
        }
    }
`



const PublishedQuestions = () => {
    const router = useRouter();
    const { seasonId} = router.query
    const toast = useRef<any | null>(null);
    const [showUploadButton, setShowUploadButton] = useState(true);


    const { data, loading, error} = useQuery(GET_PUBLISHED_QUESTIONS, {
        // fetchPolicy: "cache-and-network",
        fetchPolicy: 'network-only',
        variables:{seasonId:seasonId},
    });

    const totalRecords = data?.getPublishedQuestionsDashboard?.length || 0;



    const [first, setFirst] = useState(0);
    const [rows, setRows] = useState(5);

    const onPageChange = (event:any) => {
        setFirst(event.first);
        setRows(event.rows);
    };



    return (
        <div>
            {loading ? ( <RoundSpinner /> ) : error ? ( <ErrorPage Error={error} /> ) : (
                <div>

                    <div className=" p-fluid p-3  border-round" style={{
                        backgroundColor: "rgba(255,255,255,0.41)",
                        backdropFilter: "blur(5px)", boxShadow: "0 25px 50px -12px rgba(0,0,0,0.25)"
                    }}>
                        <p className=" text-900 text-2xl font-bold mr-2 mb-1 md:mb-2">Published Questions (Games)</p>
                        <div className="grid formgrid">
                            {data?.getPublishedQuestionsDashboard?.map((data: any) => (
                                <div className="field mb-4 col-12 md:col-6" key={data?._id}>
                                    <div className="mb-2 flex ">
                                        <div className="flex flex-column align-items-center"
                                             style={{width: '2rem'}}>
                            <span
                                className="bg-pink-600 text-0 flex align-items-center justify-content-center border-circle p-2">
                                 <i className="pi pi-inbox text-xl"/>
                            </span>
                                            <div className="h-full bg-pink-600"
                                                 style={{width: '2px', minHeight: '5rem'}}></div>
                                        </div>

                                        <div
                                            className="ml-3 mb-4 surface-card shadow-2 border-round p-4 flex-auto">

                                            <p className="text-900 text-sm mt-0 font-bold">Published Start Date:
                                                <span
                                                    className="font-normal text-pink-600"> {new Date(data.startDate).toLocaleString()}</span>
                                            </p>

                                            <p className="text-900 text-sm mt-0 font-bold">Published End Date:
                                                <span
                                                    className="font-normal text-yellow-600"> {new Date(data.endDate).toLocaleString()}</span>
                                            </p>

                                            <div className="border-round p-4">

                                                <div className="mb-5">
                                                    <p className=" text-900 text-1xl font-bold mr-2 mb-1 md:mb-2">Prize</p>
                                                    <p className=" text-900 font-normal mr-2 mb-1 md:mb-2 capitalize">
                                                        {formatNaira(data?.amount)}
                                                    </p>
                                                </div>

                                                <div className="mb-5">
                                                    <p className=" text-900 text-1xl font-bold mr-2 mb-1 md:mb-2">Question</p>
                                                    <p className=" text-900 font-normal mr-2 mb-1 md:mb-2 capitalize">
                                                        {data?.question}</p>
                                                </div>



                                                <p className=" text-900 text-1xl font-bold mr-2 mb-1 md:mb-2">Answer
                                                    Options</p>

                                                <ul className=" p-0 mt-4">
                                                    {data?.options?.map((option: any, index: any) => (
                                                        <li key={index}
                                                            className=" capitalize flex flex-column md:flex-row md:align-items-center md:justify-content-between mb-3">

                                     <span
                                         className="inline-block text-900 font-medium mr-2 mb-1 md:mb-0">{index + 1}. {option}</span>

                                                        </li>
                                                    ))}


                                                </ul>
                                            </div>


                                        </div>
                                    </div>

                                </div>
                            ))}
                            <div className="field mb-4 col-12 md:col-12">
                                <Paginator first={first} rows={rows} totalRecords={totalRecords}
                                           onPageChange={onPageChange}/>
                            </div>
                        </div>


                    </div>

                </div>
            )}
        </div>

    )
}

export default PublishedQuestions