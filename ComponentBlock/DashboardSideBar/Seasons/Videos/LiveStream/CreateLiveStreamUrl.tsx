import React, {useRef, useState} from "react";
import {gql, useMutation} from "@apollo/client";
import {Toast} from "primereact/toast";
import {Button} from "primereact/button";
import Template from "../../../../../components/Dialog/CustomDialog";



const GET_STREAMING_KEY = gql`
    query GetAllLiveStreams($page: Int, $limit: Int) {
        getAllLiveStreams(page: $page, limit: $limit) {
            docs {
                title
                description
                _id
                isLive
            }
            pageInfo {
                hasNextPage
                hasPrevPage
                totalPages
                nextPage
                prevPage
                totalDocs
            }
        }
    }
`;

const GET_ACTIVE_STREAMING_URL = gql`
    query Query {
        RetrieveCurrentLiveStream
    }
`

const  START_LIVE_STREAM = gql`
    mutation StartLiveStream($streamId: ID!) {
        startLiveStream(streamId: $streamId)
    }
`;

const CreateLiveURL = ({Details, visible, setVisible,}:any)=>{
    const toast = useRef<any>(null);
    const title = "Start Live Video Streaming"

    const [StartLiveStream, { loading}] = useMutation(START_LIVE_STREAM, {
        refetchQueries: [{query: GET_STREAMING_KEY, variables: { page: 1, limit: 20}}, {query: GET_ACTIVE_STREAMING_URL}],
        onCompleted: async (data) => {
            await toast.current.show({
                severity: 'success',
                summary: 'success',
                detail: "Streaming Started Successfully",
                life: 10000,
            });
            setVisible(false)
        },
        onError: async (error) => {
            setVisible(false)
        }
    });

    const toggleStatus = async () => {
       try{
         await StartLiveStream({
               variables: {
                   streamId: Details?._id,
               },
           })
       }catch(error){
           console.log(error)
       }

    };


    return (
        <div>
            <Toast ref={toast}/>
            <Template visible={visible} setVisible={setVisible} title={title}>

        <div className="capitalize  align-items-center">

                <p className="m-0">
                    <span className="font-bold text-red-500">N/B: </span>
                    Creating this Live Video Streaming will de-Activate all other Streaming Link and mark this
                    particular Streaming Link as
                    Active.
                </p>

                {/*
                   // ${isActive ? "text-red-500 " : "text-green-500"}
                */}
                <Button icon="pi pi-credit-card text-md"
                        className='mt-2 text-md h-full p-3 mt-4 bg-green-600 gap-1   border-none cursor-pointer'
                        loading={loading}
                        onClick={toggleStatus}>
                    {loading ? "Please wait..." : "Start Live Stream"}
                </Button>
            </div>
            </Template>
        </div>
    )
}


export default CreateLiveURL