import {useRouter} from "next/router";
import React, {useRef, useState} from "react";
import {useQuery} from "@apollo/client";
import {Button} from "primereact/button";
import {Dropdown} from "primereact/dropdown";
import {DataTable} from "primereact/datatable";
import {Column} from "primereact/column";
import {Sidebar} from "primereact/sidebar";
import {GET_SEASON_HOUSEMATES} from "../../../../../components/GraphQl/Query";
import {Avatar, sortOptions} from "../../SeasonHouseMates/SeasonHouseMates";
import {TableLoading} from "../../../../../components/Dialog/SkeletonLoader";
import SeasonsNewHouseMate from "../../SeasonHouseMates/SeasonsNewHouseMate";
import ErrorPage from "../../../../../components/Utility/ErrorPage";
import RoundSpinner from "../../../../../components/Utility/RoundSpinner";
import TimeDisplay from "../../../../../components/Utility/TimeFormatter";



const HouseMates = ()=> {
    const router = useRouter();
    const [visibleRight, setVisibleRight] = useState(false);
    const toast = useRef(null);
    const [sortKey, setSortKey] = useState('in_housemate');
    const {seasonId} = router.query


    const {data, loading, error}: any = useQuery(GET_SEASON_HOUSEMATES, {
        // fetchPolicy: 'cache-and-network',
        fetchPolicy: 'network-only',
        variables: {seasonId: seasonId, status: sortKey,  page: 1, limit: 20}
    })


    const Configure = ({mateId}: any) => {
        return (
            <div>
                <Button
                    className="bg-transparent text-orange-600 text-sm gap-1 px-1   border-none cursor-pointer"
                    icon="pi pi-cog"
                    aria-controls="popup_menu_right" aria-haspopup
                    onClick={() => {
                        router.push(`/dashboard/season/${seasonId}/housemates/${mateId}/details`);
                    }}
                >view house mate</Button>
            </div>

        )
    }

    const DateAndTimeRow = ({rowData}: any) => {
        const updatedAtDate = new Date(rowData?.createdAt);
        const date = updatedAtDate.toLocaleDateString();
        const time = updatedAtDate.toLocaleTimeString();
        return (
            <div className="flex">
                <div className="text-sm">{date}</div>
                <div className="pl-3 text-sm">{time}</div>
                {/*<div className="pl-3">{rowData?.templateName}</div>*/}
            </div>
        );
    };


    const onSortChange = (e:any) => {
        setSortKey(e.value);
    };


    const header = <div className="flex mt-0 mb-2 justify-content-between">
        <Button icon="pi pi-server" label="Next 9Ja Housemate" className="text-orange-600 bg-transparent border-none"/>

        <div className="flex justify-content-end">
            <Button icon="pi pi-image" className="text-xs mr-3" label="Add New HouseMate"
                    onClick={() => setVisibleRight(true)}/>

            <Dropdown value={sortKey} options={sortOptions} optionLabel="name"
                      placeholder="Sort HouseMate"
                      onChange={onSortChange}
            />
        </div>

    </div>


    return (
        <div>
            {loading ? (<RoundSpinner/>) : error ? (<ErrorPage Error={error}/>) : (
                <div>
                    <div className="surface-ground">

                        <div className="grid">
                            <div className="col-12 lg:col-4 p-3">
                                <div
                                    style={{borderTop:"3px solid #633889", borderRadius:"10px"}}
                                    className="p-3 border-round shadow-2 flex align-items-center surface-card">
                                    <div style={{width: '48px', height: '48px', borderRadius: '10px'}}
                                         className=" inline-flex align-items-center justify-content-center mr-3">
                                        <i className="pi pi-users text-orange-600 text-3xl"></i>
                                    </div>
                                    <div>
                                <span
                                    className="text-900 text-xl font-medium mb-2">{data?.getAllSeasonsHousemates?.length || 0}</span>
                                        <p className="mt-1 mb-0 text-600 font-medium text-sm">Next Najia
                                            HouseMate</p>
                                    </div>
                                    <div className="ml-auto">
                                        <Button icon="pi pi-ellipsis-v"
                                                className="p-button-text p-button-plain p-button-rounded"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="col-12 lg:col-4 p-3">
                                <div style={{borderTop:"3px solid #633889", borderRadius:"10px"}}
                                    className="p-3 border-round shadow-2 flex align-items-center surface-card">
                                    <div style={{width: '48px', height: '48px', borderRadius: '10px'}}
                                         className=" inline-flex align-items-center justify-content-center mr-3">
                                        <i className="pi pi-shield text-orange-600 text-3xl"></i>
                                    </div>
                                    <div>
                                        <span className="text-900 text-xl font-medium mb-2">0</span>
                                        <p className="mt-1 mb-0 text-600 font-medium text-sm">Active House
                                            Mates</p>
                                    </div>
                                    <div className="ml-auto">
                                        <Button icon="pi pi-ellipsis-v"
                                                className="p-button-text p-button-plain p-button-rounded"
                                        />
                                    </div>
                                </div>
                            </div>
                            <div className="col-12 lg:col-4 p-3">
                                <div style={{borderTop:"3px solid #633889", borderRadius:"10px"}}
                                    className="p-3 border-round shadow-2 flex align-items-center surface-card">
                                    <div style={{width: '48px', height: '48px', borderRadius: '10px'}}
                                         className=" inline-flex align-items-center justify-content-center mr-3">
                                        <i className="pi pi-wallet text-orange-600 text-3xl"></i>
                                    </div>
                                    <div>
                                        <span className="text-900 text-xl font-medium mb-2">0</span>
                                        <p className="mt-1 mb-0 text-600 font-medium text-sm">Evicted
                                            House Mates</p>
                                    </div>
                                    <div className="ml-auto">
                                        <Button icon="pi pi-ellipsis-v"
                                                className="p-button-text p-button-plain p-button-rounded"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="">
                        <div className="flex mt-0 mb-2 justify-content-end">

                        </div>



                        {loading ? (
                            <TableLoading/>
                        ) : (
                            <DataTable className="capitalize text-sm" value={data?.getAllSeasonsHousemates}
                                       tableStyle={{minWidth: '50rem'}}
                                       rows={6} paginator header={header}
                                       responsiveLayout="scroll">
                                <Column field="code" header="Icon" body={<Avatar/>}/>
                                <Column field="firstName" header="Name"/>
                                <Column field="service" header=""/>
                                <Column field="email" header="Email" sortable/>
                                <Column field="status" header="Status"/>
                                {/*<Column header="Date" body={(rowData) => <DateAndTimeRow rowData={rowData}/>}/>*/}

                                <Column field="Date" header="Date" body={(rowData) =>  <TimeDisplay createdAt={rowData?.createdAt} />}/>



                                <Column field="_id" header="Details"
                                        body={(rowData) => <Configure mateId={rowData?._id}/>}/>
                            </DataTable>
                        )}

                    </div>

                    <Sidebar
                        className="surface-card border-none  flex justify-content-center md:justify-content-end bg-no-repeat bg-cover md:bg-contain"
                        style={{
                            backdropFilter: "blur(9px)",
                            // backgroundImage: 'url("/layout/images/next2.png"),',
                            width: "60%",
                            height: "95%",
                            borderRadius:"1rem"
                        }}
                        visible={visibleRight} position="right" onHide={() => setVisibleRight(false)}>
                        <div
                            style={{
                                position: "absolute",
                                top: 0,
                                left: 0,
                                right: 0,
                                bottom: 0,
                                backgroundImage: 'url("/layout/images/next2.png")',
                                backgroundSize: "cover",
                                backgroundRepeat: "no-repeat",
                                filter: "blur(5px)",
                                zIndex: -1 // Ensure the background is behind other content
                            }}
                        ></div>
                        <SeasonsNewHouseMate setVisibleRight={setVisibleRight}/>
                    </Sidebar>

                </div>
            )}

        </div>

    )
}


export default HouseMates