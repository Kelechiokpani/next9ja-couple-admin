import React, { useContext, useEffect, useRef, useState } from 'react';
import { ChartData, ChartOptions } from 'chart.js';
import {useQuery} from "@apollo/client";
import {Chart} from "primereact/chart";
import {LayoutContext} from "../../../../layout/context/layoutcontext";
import {OVERVIEW_ANALYTICS, SEASON_OVERVIEW_ANALYTICS} from "../../../../components/GraphQl/Query";
import {useRouter} from "next/router";
import ErrorPage from "../../../../components/Utility/ErrorPage";
import RoundSpinner from "../../../../components/Utility/RoundSpinner";


const Overview = () =>{
    const [lineOptions, setLineOptions] = useState<ChartOptions>({});
    const { layoutConfig } = useContext(LayoutContext);
    const router = useRouter();
    const {seasonId} = router.query


    const {data:Data, error, loading}: any = useQuery(SEASON_OVERVIEW_ANALYTICS, {
        // fetchPolicy: 'cache-and-network',
        fetchPolicy: 'network-only',
        variables:{seasonId:seasonId}
    })



    const couples = Data?.SeasonSpecificStatistics?.data?.seasonTotalCouples || [];
    const EvictionsStatus = Data?.SeasonSpecificStatistics?.data?.seasonHousemateEvictionStatus || [];
    const videos = Data?.SeasonSpecificStatistics?.data?.seasonVideos || [];
    const statusData = EvictionsStatus.reduce((acc:any, item:any) => {
        if (!acc[item.status]) {
            acc[item.status] = 0;
        }
        acc[item.status] += item.total;
        return acc;
    }, {});

    const coupleData = couples.reduce((acc:any, item:any) => {
        if (!acc[item.type]) {
            acc[item.type] = { totalCouples: 0, totalVotes: 0 };
        }
        acc[item.type].totalCouples += item.totalCouples;
        acc[item.type].totalVotes += item.totalVotes;
        return acc;
    }, {});

    const videosData = videos.reduce((acc: number, video: any) => {
        return acc + video.totalVideos;
    }, 0);





    const lineData: ChartData = {
        labels: ['', 'Couples', 'Couples Votes','Videos', 'In Housemate', 'Up For Eviction', 'Evicted', 'Winner'],
        datasets: [
            {
                label: 'Couples',
                data: [coupleData?.couples?.totalCouples || 0, 0, 0, ],
                fill: false,
                backgroundColor: '#2f4860',
                borderColor: '#2f4860',
                tension: 0.4
            },
            {
                label: 'Couples Votes',
                data: [coupleData?.couples?.totalVotes || 0, 0, 0, coupleData?.couples?.totalVotes || 0, 0, 0],
                fill: false,
                backgroundColor: '#0693ad',
                borderColor: '#0693ad',
                tension: 0.4
            },
            {
                label: 'Videos',
                data: [videosData.totalVideos || 0, 0, 0, 0, videosData.totalVideos || 0, 0, 0, 0],
                fill: false,
                backgroundColor: '#6d25d9',
                borderColor: '#6d25d9',
                tension: 0.4
            },
            {
                label: 'In Housemate',
                data: [statusData.in_housemate || 0, 0, 0, statusData.in_housemate || 0, 0, 0],
                fill: false,
                backgroundColor: '#000000',
                borderColor: '#000000',
                tension: 0.4
            },
            {
                label: 'Up For Eviction',
                data: [statusData.up_for_eviction || 0, 0, 0, statusData.up_for_eviction || 0, 0, 0],
                fill: false,
                backgroundColor: '#ec8f17',
                borderColor: '#ec8f17',
                tension: 0.4
            },
            {
                label: 'Evicted',
                data: [statusData.evicted || 0, 0, 0, statusData.evicted || 0, 0, 0],
                fill: false,
                backgroundColor: '#d90719',
                borderColor: '#d90719',
                tension: 0.4
            },
            {
                label: 'Winner',
                data: [statusData.winner || 0, 0, 0, statusData.winner || 0, 0, 0],
                fill: false,
                backgroundColor: '#03c50e',
                borderColor: '#03c50e',
                tension: 0.4
            },


        ]
    };


    return(
        <div>
            {loading ? ( <RoundSpinner /> ) : error ? ( <ErrorPage Error={error} /> ) : (
                <div>
                        <div className="grid">

                            <div className="col-12 xl:col-9">
                                <div className="card mb-0">
                                    <h5>Season Analytics </h5>
                                    <Chart type="line" data={lineData} options={lineOptions}/>
                                </div>

                            </div>


                            <div className="col-12 xl:col-3">
                                <div className="col-12 lg:col-6 xl:col-12" >
                                    <div className="card mb-0" style={{borderTop:"3px solid #633889", borderRadius:"10px"}}>
                                        <div className="flex justify-content-between">
                                            <div>
                                                <p className="block  text-xs font-bold mb-5"> Couples</p>
                                                <p className=" mt-4 block  text-xs font-bold"> Couples Votes</p>
                                            </div>
                                            <div>
                                                <div
                                                    className="mb-3 flex align-items-center justify-content-center bg-indigo-100 border-round"
                                                    style={{width: '2.5rem', height: '2rem'}}>
                                <span
                                    className="text-900 font-bold text-xs">{coupleData?.couples?.totalCouples || 0} </span>
                                                </div>
                                                <div
                                                    className="flex align-items-center justify-content-center bg-orange-100 border-round"
                                                    style={{width: '2.5rem', height: '2rem'}}>
                                <span
                                    className="text-900 font-bold text-xs">{coupleData?.couples?.totalVotes || 0} </span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-12 lg:col-6 xl:col-12">
                                    <div className="card mb-0" style={{borderTop:"3px solid #633889", borderRadius:"10px"}}>
                                        <div className="flex justify-content-between">
                                            <div>
                                                <p className="block  text-xs font-bold mb-5"> In_Housemate</p>
                                                <p className=" mt-4 block  text-xs font-bold">Up_For_Eviction</p>
                                            </div>

                                            <div>
                                                <div
                                                    className="mb-3 flex align-items-center justify-content-center bg-indigo-100 border-round"
                                                    style={{width: '2.5rem', height: '2rem'}}>
                                <span
                                    className="text-900 font-bold text-xs">{statusData?.in_housemate || 0} </span>
                                                </div>
                                                <div
                                                    className="flex align-items-center justify-content-center bg-orange-100 border-round"
                                                    style={{width: '2.5rem', height: '2rem'}}>
                                <span
                                    className="text-900 font-bold text-xs">{statusData.up_for_eviction || 0} </span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-12 lg:col-6 xl:col-12">
                                    <div className="card mb-0" style={{borderTop:"3px solid #633889", borderRadius:"10px"}}>
                                        <div className="flex justify-content-between">
                                            <div>
                                                <p className="block  text-xs font-bold mb-5"> Evicted</p>
                                                <p className=" mt-4 block  text-xs font-bold">Winner</p>
                                            </div>

                                            <div>
                                                <div
                                                    className="mb-3 flex align-items-center justify-content-center bg-red-100 border-round"
                                                    style={{width: '2.5rem', height: '2rem'}}>
                                <span
                                    className="text-900 font-bold text-xs">{statusData.evicted || 0} </span>
                                                </div>
                                                <div
                                                    className="flex align-items-center justify-content-center bg-green-100 border-round"
                                                    style={{width: '2.5rem', height: '2rem'}}>
                                <span
                                    className="text-900 font-bold text-xs">{statusData.winner || 0} </span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-12 lg:col-6 xl:col-12">
                                    <div className="card mb-0" style={{borderTop:"3px solid #633889", borderRadius:"10px"}}>
                                        <div className="flex justify-content-between">
                                            <div>
                                                <p className="block  text-xs font-bold mb-5"> Videos</p>
                                            </div>

                                            <div>
                                                <div
                                                    className="mb-3 flex align-items-center justify-content-center bg-red-100 border-round"
                                                    style={{width: '2.5rem', height: '2rem'}}>
                                                    <span
                                                        className="text-900 font-bold text-xs">{videosData || 0} </span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                            </div>

                        </div>
                </div>

            )}

        </div>

    )
}


export default Overview