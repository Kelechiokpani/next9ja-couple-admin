import React, {useRef, useState} from "react";
import {gql, useMutation} from "@apollo/client";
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
const  STOP_LIVE_STREAM = gql`
    mutation StopLiveStream($streamId: ID!) {
        stopLiveStream(streamId: $streamId)
    }
`;


const StopStreamingVideo = ({Details, visibles, setVisibles,}:any)=>{
    const toast = useRef<any>(null);
    const title = "Stop Live Video Streaming"

    const [StopLiveStream, { loading}] = useMutation(STOP_LIVE_STREAM, {
        awaitRefetchQueries:true,
        refetchQueries: [ {query: GET_ACTIVE_STREAMING_URL}, {query: GET_STREAMING_KEY, variables: { page: 1, limit: 20}},],
        onCompleted: async (data) => {
            await toast.current.show({
                severity: 'success',
                summary: 'success',
                detail: "Streaming Stopped Successfully",
                life: 10000,
            });
            setVisibles(false)
        },
        onError: async (data) => {
            setVisibles(false)
        }

    });

    const toggleStatus = async () => {
        try{
            await StopLiveStream({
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
            <Template visible={visibles} setVisible={setVisibles} title={title}>
                <div className="capitalize  align-items-center">
                    <p className="m-0">
                        <span className="font-bold text-red-500">N/B: </span>
                       Stopping this Live Video Streaming will de-Activate Streaming Link and mark this
                        particular Streaming Link as In-Active.
                    </p>

                    <Button icon="pi pi-credit-card text-md"
                            className='mt-2 text-md h-full p-3 mt-4 bg-red-600 gap-1   border-none cursor-pointer'
                            loading={loading}
                            onClick={toggleStatus}>
                        {loading ? "Please wait..." : "Stop Live Stream"}
                    </Button>
                </div>
            </Template>
        </div>
    )
}


export default StopStreamingVideo