import CustomForm, {IFormInput, IFormValues} from "../../../../../components/custorm-form";
import React, {useRef, useState} from "react";
import * as yup from "yup";
import Input from "../../../../../components/custorm-form/inputs/input";
import 'video-react/dist/video-react.css';
import styled, {keyframes} from "styled-components";
import Template from "../../../../../components/Dialog/CustomDialog";
import {Button} from "primereact/button";
import {gql, useMutation, useQuery} from "@apollo/client";
import TextArea from "../../../../../components/custorm-form/inputs/textArea";
import {FormikHelpers} from "formik";
import {useRouter} from "next/router";
import {Toast} from "primereact/toast";
import {DataTable} from "primereact/datatable";
import {Column} from "primereact/column";
import {Avatar} from "../../SeasonHouseMates/SeasonHouseMates";
import CreateLiveURL from "../LiveStream/CreateLiveStreamUrl";
import StopStreamingVideo from "../LiveStream/StopLiveStreaming";
import {Skeleton} from "primereact/skeleton";
import ErrorPage from "../../../../../components/Utility/ErrorPage";
import RoundSpinner from "../../../../../components/Utility/RoundSpinner";




const CREATE_NEW_STREAMING_KEY = gql`
   mutation CreateLiveStream($data: IStreamInput!) {
     createLiveStream(data: $data)
   }
`;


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

const schema = yup.object({
    title: yup.string().required(),
    description: yup.string().required(),
});


const inputList: Array<IFormInput> = [
    {
        name: "title",
        as: Input,
        placeholder: "Streaming Key Title",
        label: 'Streaming Key Title'
    },
    {
        name: "description",
        as: TextArea,
        placeholder: "Streaming Key Description",
        label: 'Streaming Key Description'
    },
];


const GenerateStreamingKey = ()=>{
    const toast = useRef<Toast | null>(null);
    const title = "Generate Video Streaming Key"
    const router = useRouter();
    const [visible, setVisible] = useState<boolean>(false);

    const [createStream, setCreateStream] = useState<boolean>(false);
    const [stopStream, setStopStream] = useState<boolean>(false);
    const [details, setDetails] = useState(null);


    const {seasonId} = router.query

    const [CreateLiveStream, {data, loading}] = useMutation(CREATE_NEW_STREAMING_KEY, {
        refetchQueries: [{query: GET_STREAMING_KEY, variables: { page: 1, limit: 20}}],
        onCompleted: async (data) => {
            setVisible(false);
            toast.current.show({
                severity: 'success',
                summary: 'success',
                detail: `${data?.createLiveStream}`,
                life: 10000,
            });

        },

    });


    const {data:Data, loading:Loading, error}: any = useQuery(GET_STREAMING_KEY, {
        // fetchPolicy: 'cache-and-network',
        fetchPolicy: 'network-only',
        variables: { page: 1, limit: 20}
    })

    const {data:current, loading:LoadingCurrent}: any = useQuery(GET_ACTIVE_STREAMING_URL, {
        // fetchPolicy: 'cache-and-network',
        fetchPolicy: 'network-only',
    })



    const handleSubmit = async (payload: IFormValues, helpers: FormikHelpers<IFormValues>) => {
       try{
           await CreateLiveStream({variables: {data: {...payload, seasonId:seasonId}}})
       }catch(error){
           console.log(error)
       }
    };


    const handleSet = () => {
        setVisible(true)
    }


    const Status = ({rowData}: any) => {
        return (
            <div className="">
                {rowData?.isLive === true ? (
                    <Button
                        className=" bg-transparent text-green-500 text-sm font-bold gap-1 px-1 border-none"
                        icon="pi pi-bolt"
                        aria-controls="popup_menu_right" aria-haspopup
                    >active</Button>
                ) : (
                    <Button
                        className="bg-transparent text-orange-500  text-sm gap-1 px-1 border-none"
                        icon="pi pi-asterisk text-xs"
                        aria-controls="popup_menu_right" aria-haspopup
                    >In-active</Button>
                )}

            </div>

        )
    }


    const Stop = ({rowData}:any) => {
        const handleUpdate = (rowData:any) => {
            setDetails(rowData);
            setStopStream(true)
        }

        return (
            <div>
                <Button
                    className="bg-transparent text-red-600 text-sm gap-1 px-1   border-none cursor-pointer"
                    icon="pi pi-times text-xs"
                    aria-controls="popup_menu_right" aria-haspopup
                    onClick={() => handleUpdate(rowData)}
                >stop stream</Button>
            </div>

        )
    }

    const Create = ({rowData}:any) => {
        const handleStart = (rowData:any) => {
            setDetails(rowData);
            setCreateStream(true)
        }

        const handleStop = (rowData:any) => {
            setDetails(rowData);
            setStopStream(true)
        }

        return (
            <div>
                {rowData?.isLive === true ? (
                    <Button
                        className="bg-transparent text-red-600 text-sm gap-1 px-1   border-none cursor-pointer"
                        icon="pi pi-times text-xs"
                        aria-controls="popup_menu_right" aria-haspopup
                        onClick={() => handleStop(rowData)}
                    >stop stream</Button>
                ):(
                    <Button
                        className="bg-transparent text-indigo-600 text-sm gap-1 px-1   border-none cursor-pointer"
                        icon="pi pi-pencil text-xs"
                        aria-controls="popup_menu_right" aria-haspopup
                        onClick={() => handleStart(rowData)}
                    >start stream</Button>
                )}

            </div>

        )
    }



    return (
        <div>

            {Loading ? ( <RoundSpinner /> ) : error ? ( <ErrorPage Error={error} /> ) : (
                <div className="w-full surface-card py-6 px-5">
                    <div>
                        <div>
                            <div className="font-medium text-1xl text-900 mb-3 text-green-600">Live Active
                                Streaming URL
                            </div>
                            <div className="grid">


                                <div className=" col-12 md:col-9">

                                    {LoadingCurrent ? (
                                        <Skeleton height="2rem" className="mb-2"/>
                                    ) : (
                                        <div>
                                            {current?.RetrieveCurrentLiveStream === null ? (
                                                <div
                                                    className=" border-1 surface-border surface-card border-round p-3 flex flex-column md:flex-row align-items-center z-1">
                                                    <i className="pi pi-pause-circle text-orange-500 text-2xl md:text-4xl mb-2 md:mb-0 mr-0 md:mr-3"></i>
                                                    <div>
                                                        <div
                                                            className="text-900 font-medium mb-1 capitalize"></div>
                                                        <p className="text-900 font-medium  capitalize">
                                                            No Active Video URL
                                                        </p>

                                                    </div>
                                                </div>
                                            ) : (
                                                <div
                                                    className=" border-1 surface-border surface-card border-round p-3 flex flex-column md:flex-row align-items-center z-1">
                                                    <i className="pi pi-play-circle text-green-500 text-2xl md:text-4xl mb-2 md:mb-0 mr-0 md:mr-3"></i>
                                                    <div>
                                                        <a className=" text-sm font-medium lowercase"
                                                           href={current?.RetrieveCurrentLiveStream}
                                                           target="_blank"
                                                           rel="noopener noreferrer">
                                                            {current?.RetrieveCurrentLiveStream}
                                                        </a>


                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    )}


                                </div>

                                <div className="col-12 md:col-3 flex justify-content-end ">

                                    <div>
                                        <div className="text-900 font-medium  capitalize mb-2">Generate New
                                            Key
                                        </div>
                                        <Button icon="pi pi-pencil"
                                                className=" text-xs  bg-white text-orange-600"
                                                label="Generate New Key"
                                                onClick={handleSet}/>

                                    </div>

                                </div>
                            </div>

                        </div>

                                <DataTable className="text-sm capitalize mt-6 "
                                           value={Data?.getAllLiveStreams?.docs}
                                           tableStyle={{minWidth: '50rem'}}
                                           rows={6} paginator responsiveLayout="scroll">
                                    <Column field="code" header="Icon" body={<Avatar/>} style={{width: "10%"}}/>
                                    <Column field="title" header="Streaming Key Title"/>
                                    <Column field="isActive" header="Streaming Key status"
                                            body={(rowData) => <Status rowData={rowData}/>}/>
                                    <Column header="Streaming"
                                            body={(rowData: any) => <Create rowData={rowData}/>}/>
                                </DataTable>

                    </div>


                    <CreateLiveURL visible={createStream} setVisible={setCreateStream} Details={details}/>
                    <StopStreamingVideo visibles={stopStream} setVisibles={setStopStream} Details={details}/>

                    <Template visible={visible} setVisible={setVisible} title={title}>
                        <div className="grid formgrid p-fluid">
                            <div className="field mb-4 col-12 md:col-12">
                                <span className="text-red-600 text-sm hidden md:block">Please Note that Generating a New Streaming Key will disable Every other Active Streaming Key</span>
                                <CustomForm
                                    initialValues={{title: "", description: "", seasonId: seasonId as string}}
                                    initialSchema={schema}
                                    submitButtonText={"Generate Key"}
                                    onSubmitFunction={handleSubmit}
                                    loading={loading}
                                    formInputs={inputList}
                                />
                            </div>

                            {/*<div className="field col-12 md:col-6">*/}
                            {/*    <BouncingText className="flex justify-content-center">Live Video Preview</BouncingText>*/}

                            {/*    /!*<div className="bg-indigo-50 p-4">*!/*/}
                            {/*    /!*    <div>*!/*/}
                            {/*    /!*        <HlsVideoPlayer*!/*/}
                            {/*    /!*            poster="https://rukminim2.flixcart.com/image/850/1000/xif0q/poster/r/t/z/small-poster-youtube-video-hosting-logo-google-sl-18609-wall-original-imagm2zkhzskxqqk.jpeg?q=20&crop=false"*!/*/}
                            {/*    /!*            src="https://flipfit-cdn.akamaized.net/flip_hls/661f570aab9d840019942b80-473e0b/video_h1.m3u8"*!/*/}

                            {/*    /!*            autoPlay={true}*!/*/}
                            {/*    /!*            controls={true}*!/*/}
                            {/*    /!*            width="400"*!/*/}
                            {/*    /!*            height="200"*!/*/}
                            {/*    /!*        />*!/*/}
                            {/*    /!*    </div>*!/*/}
                            {/*    /!*</div>*!/*/}

                            {/*    /!*<p className="font-bold capitalize ">Episode One</p>*!/*/}

                            {/*</div>*/}
                        </div>

                    </Template>

                </div>
            )}

        </div>

    )
}


const bounce = keyframes`
    0%, 20%, 50%, 80%, 100% {
        transform: translateY(0);
    }
    40% {
        transform: translateY(-30px);
    }
    60% {
        transform: translateY(-15px);
    }
`;

const BouncingText = styled.div`
    display: inline-block;
    font-size: 14px;
    font-weight: bold;
    animation: ${bounce} 2s infinite;
`;

export default GenerateStreamingKey