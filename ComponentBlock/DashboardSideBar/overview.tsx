import React, { useContext, useEffect, useRef, useState } from 'react';
import { LayoutContext } from '../../layout/context/layoutcontext';
import { ChartData, ChartOptions } from 'chart.js';
import {useQuery} from "@apollo/client";
import {GET_STAFFS, OVERVIEW_ANALYTICS} from "../../components/GraphQl/Query";
import {Chart} from "primereact/chart";
import {Toast} from "primereact/toast";
import ErrorPage from "../../components/Utility/ErrorPage";
import RoundSpinner from "../../components/Utility/RoundSpinner";
import {MdOndemandVideo} from "react-icons/md";
import {IoIosPeople} from "react-icons/io";
import {RiAdminFill} from "react-icons/ri";
import {IoPersonAdd} from "react-icons/io5";


const Overview = () =>{
    const toast = useRef(null);
    const [lineOptions, setLineOptions] = useState<ChartOptions>({});
    const { layoutConfig } = useContext(LayoutContext);

    const {data, loading, error} = useQuery(OVERVIEW_ANALYTICS, {
        // fetchPolicy: 'cache-and-network',
        fetchPolicy: 'network-only',
    })


    const video = data?.DashboardStatistics?.data.videosUpload || [];
    const userRoles = data?.DashboardStatistics?.data.userRoles || [];
    const couplesPerSeason = data?.DashboardStatistics?.data.totalCouplesPerSeason || [];

    const rolesData = userRoles.reduce((acc: any, role: any) => {
        acc[role.type] = role.total;
        return acc;
    }, {});

    const videoData = video.reduce((acc: any, role: any) => {
        acc[role.type] = role.total;
        return acc;
    }, {});

    const coupleData = couplesPerSeason.reduce((acc: any, role: any) => {
        acc[role.type] = role.totalCouples;
        return acc;
    }, {});



    const lineData: ChartData = {
        labels: ['', 'admin', 'staff', 'housemate','videosUpload'],
        datasets: [
            {
                label: 'Admin',
                data: [rolesData.admin || 0, 0, 0, ],
                fill: false,
                backgroundColor: '#2f4860',
                borderColor: '#2f4860',
                tension: 0.4
            },
            {
                label: 'Staff',
                data: [rolesData.staff || 0, 0, 0, rolesData.staff || 0, 0, 0],
                fill: false,
                backgroundColor: '#157757',
                borderColor: '#157757',
                tension: 0.4
            },
            {
                label: 'Housemate',
                data: [rolesData.housemate || 0, 0, 0, rolesData.housemate || 0, 0, 0],
                fill: false,
                backgroundColor: '#ec8f17',
                borderColor: '#ec8f17',
                tension: 0.4
            },
            {
                label: 'videos Upload',
                data: [videoData.premium || 0, 0, 0, 0, videoData.premium || 0, 0, 0, 0],
                fill: false,
                backgroundColor: '#6d25d9',
                borderColor: '#6d25d9',
                tension: 0.4
            }
        ]
    };



    return(
        <div>

            {loading ? ( <RoundSpinner /> ) : error ? ( <ErrorPage Error={error} /> ) : (
                <div className="grid">
                    <div className="col-12 lg:col-6 xl:col-3">
                        <div className="card mb-0" style={{borderTop:"3px solid #633889", borderRadius:"10px"}}>
                            <div className="flex justify-content-between mb-3">
                                <div>
                                    <span className="block text-500 font-bold mb-3"> Admin</span>
                                    <div
                                        className="text-900 font-medium text-xl">{rolesData.admin || 0} </div>
                                </div>
                                <div
                                    className="flex align-items-center justify-content-center bg-purple-100 border-round"
                                    style={{width: '2.5rem', height: '2.5rem'}}>
                                    <RiAdminFill className="text-purple-500 text-xl"/>
                                </div>
                            </div>

                        </div>
                    </div>
                    <div className="col-12 lg:col-6 xl:col-3">
                        <div className="card mb-0" style={{borderTop:"3px solid #633889", borderRadius:"10px"}}>
                            <div className="flex justify-content-between mb-3">
                                <div>
                                    <span className="block text-500 font-bold mb-3">Staff</span>
                                    <div
                                        className="text-900 font-medium text-xl">{rolesData.staff || 0} </div>
                                </div>
                                <div
                                    className="flex align-items-center justify-content-center bg-purple-100 border-round"
                                    style={{width: '2.5rem', height: '2.5rem'}}>
                                    <IoPersonAdd className="text-purple-500 text-xl"/>
                                </div>
                            </div>

                        </div>
                    </div>
                    <div className="col-12 lg:col-6 xl:col-3">
                        <div className="card mb-0" style={{borderTop:"3px solid #633889", borderRadius:"10px"}}>
                            <div className="flex justify-content-between mb-3">
                                <div>
                                    <span className="block text-500 font-bold mb-3">HouseMates</span>
                                    <div
                                        className="text-900 font-medium text-xl">{rolesData.housemate || 0} </div>
                                </div>
                                <div
                                    className="flex align-items-center justify-content-center bg-purple-100 border-round"
                                    style={{width: '2.5rem', height: '2.5rem'}}>
                                    <IoIosPeople className="text-purple-500 text-xl"/>

                                </div>
                            </div>

                        </div>
                    </div>
                    <div className="col-12 lg:col-6 xl:col-3">
                        <div className="card mb-0" style={{borderTop:"3px solid #633889", borderRadius:"10px"}}>
                            <div className="flex justify-content-between mb-3">
                                <div>
                                    <span className="block text-500 font-bold mb-3">Videos</span>
                                    <div
                                        className="text-900 font-medium text-xl">{videoData.premium || 0} </div>
                                </div>
                                <div
                                    className="flex align-items-center justify-content-center bg-purple-100 border-round"
                                    style={{width: '2.5rem', height: '2.5rem'}}>
                                    <MdOndemandVideo className=" text-purple-500 text-xl"/>
                                </div>
                            </div>

                        </div>
                    </div>


                    <div className="col-12 xl:col-8">
                        <div className="card">
                            <h5> Analytics </h5>
                            <Chart type="line" data={lineData} options={lineOptions}/>
                        </div>

                    </div>
                    <div className="col-12 xl:col-4">

                        <div className="card" style={{borderTop:"3px solid #633889", borderRadius:"10px"}}>
                            <div className="flex justify-content-between align-items-center mb-3">
                                <h5>Season History</h5>
                            </div>

                            <ul className="list-none p-0 m-0">
                                {data?.DashboardStatistics?.data.housemate?.slice(-5).map((role: any, index:any) => (
                                    <li key={role._id || index}
                                        className="flex flex-column md:flex-row md:align-items-center md:justify-content-between mb-4">
                                        <div>
                                                        <span
                                                            className="text-900 font-medium mr-2 mb-1 md:mb-0">{role.title}</span>
                                            <div className="mt-1 text-600">
                                                <p>House Mates</p>
                                            </div>
                                        </div>
                                        <div className="mt-2 md:mt-0 flex align-items-center">
                                            <div
                                                className="mt-4 surface-300 border-round overflow-hidden w-10rem lg:w-6rem"
                                                style={{height: '8px'}}>
                                                <div className="bg-purple-700 h-full"
                                                     style={{width: '50%'}}/>
                                            </div>
                                            <span className=" mt-4 text-orange-500 ml-3 font-bold">
                                            <p>{role.totalHousemate || 0}</p>
                                                {/*<p>{coupleData.couples || 0}</p>*/}
                                        </span>
                                        </div>
                                    </li>

                                ))}
                            </ul>
                        </div>
                    </div>

                </div>
            )}

        </div>

    )
}


export default Overview