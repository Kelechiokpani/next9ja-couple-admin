import {useRouter} from "next/router";
import React, {useRef, useState} from "react";
import {useQuery} from "@apollo/client";
import {Button} from "primereact/button";
import {DataTable} from "primereact/datatable";
import {Column} from "primereact/column";
import {Sidebar} from "primereact/sidebar";
import {GET_SEASON_COUPLES} from "../../../../../components/GraphQl/Query";
import {TableLoading} from "../../../../../components/Dialog/SkeletonLoader";
import {Avatar} from "../../SeasonHouseMates/SeasonHouseMates";
import UnCouple from "./UnCouple";
import AddCouples from "./AddCouple";
import ErrorPage from "../../../../../components/Utility/ErrorPage";
import RoundSpinner from "../../../../../components/Utility/RoundSpinner";



const CouplesList = ()=> {
    const [expandedRows, setExpandedRows] = useState<any>([]);

    const router = useRouter();
    const [visibleRight, setVisibleRight] = useState(false);
    const toast = useRef(null);
    const [sortKey, setSortKey] = useState('in_housemate');
    const {seasonId} = router.query



    const {data, loading, error}: any = useQuery(GET_SEASON_COUPLES, {
        // fetchPolicy: 'cache-and-network',
        fetchPolicy: 'network-only',
        variables: {seasonId: seasonId,  page: 1, limit: 20}
    })


    const Configure = ({coupleId}: any) => {

        return (
            <div>
                <Button
                    className="bg-transparent text-orange-600 text-sm gap-1 px-1   border-none cursor-pointer"
                    icon="pi pi-cog"
                    aria-controls="popup_menu_right" aria-haspopup
                    onClick={() => {
                        router.push(`/dashboard/season/${seasonId}/couples/${coupleId}/details`);
                    }}
                >view couples</Button>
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


    const housemateTemplate = (housemate: any) => {
        return <span className="capitalize">{housemate.firstName} {housemate.lastName}</span>
    };


    const header = <div className="flex mt-0 mb-2 justify-content-between">
        <Button icon="pi pi-server" label="Next 9Ja Couples" className="text-orange-600 bg-transparent border-none"/>
            <Button icon="pi pi-image" className="text-xs mr-3" label="Add New Couple"
                    onClick={() => setVisibleRight(true)}/>
    </div>


    const rowExpansionTemplate = (data: any) => {
        return (
            <div className="orders-subtable ml-6">
                <div className="mb-3">
                    <p className="font-bold capitalize mb-0">Status:
                        <span className="text-indigo-800 ml-2">{data.status}</span>
                    </p>
                    <p className="font-bold capitalize mb-0">Votes:
                        <span className="text-indigo-800 ml-2">{data.votes}</span>
                    </p>
                </div>

                <div className="mb-3">
                    <p className="font-bold capitalize mb-0">HouseMate1:
                        <span className="text-indigo-800 ml-2">{housemateTemplate(data.housemate1Details)}</span>
                    </p>
                    <p className="font-bold capitalize ">Email:
                        <span
                            className=" font-normal lowercase text-indigo-800 ml-2">{data.housemate1Details.email}</span>
                    </p>
                </div>

                <div className="mb-3">
                    <p className="font-bold capitalize mb-0">HouseMate2:
                        <span className="text-indigo-800 ml-2">{housemateTemplate(data.housemate2Details)}</span>
                    </p>
                    <p className="font-bold capitalize ">Email:
                        <span
                            className="font-normal lowercase text-indigo-800 ml-2">{data.housemate2Details.email}</span>
                    </p>
                </div>

            </div>
        );
    };

    return (
        <div>

            {loading ? ( <RoundSpinner /> ) : error ? ( <ErrorPage Error={error} /> ) : (
                <div>
                    <div className="surface-ground">

                        <div className="grid">
                            <div className="col-12 lg:col-4 p-3">
                                <div style={{borderTop:"3px solid #633889", borderRadius:"10px"}}
                                    className="p-3 border-round shadow-2 flex align-items-center surface-card">
                                    <div style={{width: '48px', height: '48px', borderRadius: '10px'}}
                                         className=" inline-flex align-items-center justify-content-center mr-3">
                                        <i className="pi pi-users text-orange-600 text-3xl"></i>
                                    </div>
                                    <div>
                                <span
                                    className="text-900 text-xl font-medium mb-2">{data?.getAllCouples?.length || 0}</span>
                                        <p className="mt-1 mb-0 text-600 font-medium text-sm">Next Najia
                                            Couple</p>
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
                                        <p className="mt-1 mb-0 text-600 font-medium text-sm">Active Couple</p>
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
                                        <p className="mt-1 mb-0 text-600 font-medium text-sm">In-Active
                                            Couples</p>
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
                            <DataTable className=" text-sm" value={data?.getAllCouples}
                                       tableStyle={{minWidth: '50rem'}}
                                       rows={6} paginator
                                       responsiveLayout="scroll"
                                       expandedRows={expandedRows}
                                       onRowToggle={(e) => setExpandedRows(e.data)}
                                       dataKey="_id" header={header}
                                       rowExpansionTemplate={rowExpansionTemplate}
                            >
                                <Column expander style={{width: '3em'}}/>
                                <Column field="code" header="Icon" body={<Avatar/>}/>
                                <Column field="housemate1Details" header="Housemate 1"
                                        body={(rowData) => housemateTemplate(rowData.housemate1Details)}/>

                                <Column field="housemate2Details" header="Housemate 2"
                                        body={(rowData) => housemateTemplate(rowData.housemate2Details)}/>
                                <Column field="status" header="Status"/>
                                {/*<Column header="Coupled At" body={(rowData) => <DateAndTimeRow rowData={rowData} />} />*/}
                                <Column field="_id" header="Disable"
                                        body={(rowData) => <UnCouple rowData={rowData._id}/>}/>
                                <Column field="_id" header="Details"
                                        body={(rowData) => <Configure coupleId={rowData._id}/>}/>
                            </DataTable>
                        )}

                    </div>

                    <Sidebar
                        className=" surface-card border-none  flex justify-content-center md:justify-content-end bg-no-repeat bg-cover md:bg-contain"
                        style={{
                            backdropFilter: "blur(10px)",
                            // backgroundImage: 'url("/layout/images/next2.png"),',
                            width: "45%",
                            height: "65%",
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
                                filter: "blur(10px)",
                                zIndex: -1 // Ensure the background is behind other content
                            }}
                        ></div>
                        <AddCouples setVisibleRight={setVisibleRight}/>
                    </Sidebar>

                </div>
            )}

        </div>

    )
}


export default CouplesList