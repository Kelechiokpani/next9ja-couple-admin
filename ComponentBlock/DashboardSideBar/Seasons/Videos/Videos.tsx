import {useRouter} from "next/router";
import React, {useRef, useState} from "react";
import {gql, useLazyQuery, useMutation, useQuery} from "@apollo/client";;
import HlsVideoPlayer from "./VideoPlayer";
import {GET_SEASONS, GET_SINGLE_SEASONS} from "../../../../components/GraphQl/Query";
import {ProgressSpinner} from "primereact/progressspinner";
import {DataTable} from "primereact/datatable";
import {Column} from "primereact/column";
import {Button} from "primereact/button";
import {Avatar} from "../SeasonHouseMates/SeasonHouseMates";
import GetMediaStatus from "./VideoTab/GetMediaStatus";
import ErrorPage from "../../../../components/Utility/ErrorPage";
import RoundSpinner from "../../../../components/Utility/RoundSpinner";
import {Toast} from "primereact/toast";


const RETRY_VIDEO_UPLOAD = gql`
    mutation RetryVideoProcessing($videoId: String!) {
        retryVideoProcessing(videoId: $videoId)
    }
`;


export const GET_SEASONS_VIDEOS = gql`
    query GetAllSeasonsVideo($seasonId: ID!) {
        getAllSeasonsVideo(seasonId: $seasonId) {
            docs {
                _id
                title
                description
                type
                seasonId
                dateProcessed
                mediaProcessingStatus
                isActive
                signedUrl
                thumbnailUrl
                rawVideoKey
                createdAt
                UpdatedAt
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
`

export const GET_VIDEO_BY_ID = gql`
    query GetVideoByIdDashboard($videoId: ID!) {
        getVideoByIdDashboard(videoId: $videoId) {
            _id
            title
            description
            type
            seasonId
            dateProcessed
            mediaProcessingStatus
            isActive
            signedUrl
            thumbnailUrl
            likes
            unlikes
            rawVideoKey
            createdAt
            UpdatedAt
        }
    }
`;



const SeasonVideos = ()=> {
    const router = useRouter();
    const {seasonId} = router.query
    const [expandedRows, setExpandedRows] = useState<any>([]);
    const [id, setId] = useState('');
    const toast = useRef<any>(null);


    const [RetryVideoProcessing, {loading:retryLoading}] = useMutation(RETRY_VIDEO_UPLOAD, {
        refetchQueries: [{query: GET_SEASONS_VIDEOS,  variables:{seasonId:seasonId}}],
        onCompleted: async (data) => {
            await toast.current.show({
                severity: 'success',
                summary: 'success',
                detail: `${data?.retryVideoProcessing}`,
                life: 10000,
            });

        },
    });


    const { data, loading, error} = useQuery(GET_SEASONS_VIDEOS, {
        fetchPolicy: 'network-only',
        // fetchPolicy: "cache-and-network",
        variables:{seasonId:seasonId},
    });


    const {data:season}: any = useQuery(GET_SINGLE_SEASONS, {
        fetchPolicy: 'network-only',
        // fetchPolicy: 'cache-and-network',
        variables: {seasonId: seasonId, limit: 20}
    })

    const {data:videoData}: any = useQuery(GET_VIDEO_BY_ID, {
        // fetchPolicy: 'cache-and-network',
        fetchPolicy: 'network-only',
        variables: {videoId: id}
    })



    const Submit =  async ({data}:any) => {
        try{
            await RetryVideoProcessing({variables:{videoId: data?._id}}
            )}catch(error){
            console.log(error)
        }
    }

    const header = <Button icon="pi pi-server" label="Videos" className="" />;

    const DateAndTimeRow = ({rowData}: any) => {
        const updatedAtDate = new Date(rowData?.createdAt);
        const date = updatedAtDate.toLocaleDateString();
        const time = updatedAtDate.toLocaleTimeString();
        return (
            <div className="flex">
                <div className="text-sm">{date}</div>
                <div className="text-sm pl-2">{time}</div>
            </div>
        );
    };

    const onRowExpand = async (event:any) => {
        setId(event?.data?._id)
    };


    const rowExpansionTemplate = (data: any) => {
        return (
            <div className="orders-subtable m-3">
                <div className="grid">
                    <div className="col-12 md:col-6">
                        {data?.mediaProcessingStatus === "pending" ? (
                            <div>
                                <div className="text-yellow-600 capitalize">Video Upload is pending</div>
                                <ProgressSpinner
                                    className="flex justify-content-center"
                                    style={{width: '30px', height: '30px', top: 80}}
                                    strokeWidth="8"
                                    fill="var(--surface-ground)"
                                    animationDuration=".5s"
                                />
                            </div>
                        ) : data?.mediaProcessingStatus === "processing" ? (
                            <div>
                                <div className="text-purple-800 capitalize">Video Upload processing.</div>
                                <div className="col-12">
                                    <Button type="button"
                                            onClick={() => Submit({data})}
                                            label={retryLoading ? 'Please Wait' : 'retry upload'}
                                            icon={retryLoading ? 'pi pi-spin pi-spinner' : 'pi pi-history'}
                                            className=" w-auto h-2rem mt-3  border-none text-xs"
                                            disabled={loading}
                                    />
                                </div>
                                <ProgressSpinner
                                    className="flex justify-content-center"
                                    style={{width: '30px', height: '30px', top: 80}}
                                    strokeWidth="8"
                                    fill="var(--surface-ground)"
                                    animationDuration=".5s"
                                />
                            </div>
                        ) : data?.mediaProcessingStatus === "failed" ? (
                            <div className="flex justify-content-center" style={{position: "relative"}}>
                                <p style={{position: "absolute", top: "7rem"}}
                                   className="text-red-500 text-1xl capitalize font-bold">
                                    Video Processing Failed.
                                </p>
                                <Button type="button"
                                        onClick={() => Submit({data})}
                                        label={retryLoading ? 'Please Wait' : 'retry upload'}
                                        icon={retryLoading ? 'pi pi-spin pi-spinner' : 'pi pi-history'}
                                        className=" w-auto h-2rem mt-3  border-none text-xs"
                                        disabled={loading}
                                />
                            </div>
                        ) : data?.mediaProcessingStatus === "processed" && (
                            <div>
                                <HlsVideoPlayer
                                    // src={videoData?.getVideoByIdDashboard?.signedUrl}
                                    // poster={videoData?.getVideoByIdDashboard?.thumbnailUrl}
                                    poster={data.thumbnailUrl !== null ? `${data.thumbnailUrl}` : ""}
                                    src={data.signedUrl !== null ? `${data.signedUrl}` : ""}
                                    autoPlay={true}
                                    controls={true}
                                    width="100%"
                                    height="250"
                                    hlsConfig={{
                                        maxLoadingDelay: 4,
                                        minAutoBitrate: 0,
                                        lowLatencyMode: true,
                                    }}
                                />
                            </div>
                        )}


                    </div>
                    <div className="col-12 md:col-6 ">
                        <GetMediaStatus poll={data?.mediaProcessingStatus === "processing" } mediaId={data?._id}/>
                        <div className="capitalize">
                            <p className="font-bold text-1xl text-900 mb-0">Title:</p>
                            <p>{data?.title}</p>
                        </div>
                        <div className="mt-3 capitalize">
                            <p className="font-bold text-1xl text-900 mb-0">Description:</p>
                            <p>{videoData?.getVideoByIdDashboard?.description}</p>
                        </div>

                        {/*<p className="text-indigo-700 font-bold mb-0 mt-2">*/}
                        {/*    Likes:*/}
                        {/*    <span*/}
                        {/*        className="font-bold text-1xl text-900 "> {data?.likes || 0}</span>*/}
                        {/*</p>*/}

                        {/*<p className="text-orange-400 font-bold">*/}
                        {/*    UnLikes:*/}
                        {/*    <span*/}
                        {/*        className="font-bold text-1xl text-900 mb-0"> {data?.unlikes || 0}</span>*/}
                        {/*</p>*/}

                    </div>
                </div>


            </div>
        )
    }


    return (
        <>
            <Toast ref={toast}/>
            <div>
                {loading ? (<RoundSpinner/>) : error ? (<ErrorPage Error={error}/>) : (
                    <div
                        className="surface-card border-none  justify-content-center  bg-no-repeat bg-cover md:bg-contain">
                        <div className="p-4" style={{
                            backgroundColor: "rgba(255,255,255,0.8)",
                            backdropFilter: "blur(5px)",
                        }}>

                            <div className="text-900 font-medium flex text-900 text-2xl m-3 ">
                                <i className="pi pi-youtube ml-2  text-orange-300" style={{fontSize: '3rem'}}></i>
                                <p className="ml-3 mt-2 capitalize"> {season?.getSeasonById?.title} Videos</p>
                            </div>


                            <DataTable className="text-sm capitalize" value={data?.getAllSeasonsVideo?.docs}
                                       tableStyle={{minWidth: '50rem'}}
                                       rows={6} paginator responsiveLayout="scroll"
                                       expandedRows={expandedRows}
                                       onRowToggle={(e) => setExpandedRows(e.data)}
                                       dataKey="_id"
                                       rowExpansionTemplate={rowExpansionTemplate}
                                       onRowExpand={onRowExpand}
                            >

                                <Column expander style={{width: '3em'}}/>
                                <Column field="code" header="Icon" body={<Avatar/>}/>
                                <Column field="title" header=" Title"/>
                                <Column field="type" header="Type"/>
                                <Column field="mediaProcessingStatus" header="Status"/>
                                <Column field="Date" header="Date Uploaded"
                                        body={(rowData) => <DateAndTimeRow rowData={rowData}/>}/>
                            </DataTable>


                        </div>

                    </div>

                )}

            </div>
        </>


    )
}


export default SeasonVideos