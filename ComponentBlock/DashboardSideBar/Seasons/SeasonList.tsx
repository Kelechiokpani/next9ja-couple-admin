import {Button} from "primereact/button";
import {DataTable} from "primereact/datatable";
import {Column} from "primereact/column";
import React, {useEffect, useRef, useState} from "react";
import {Toast} from "primereact/toast";
import {GET_SEASONS} from "../../../components/GraphQl/Query";
import {useQuery} from "@apollo/client";
import {TableLoading} from "../../../components/Dialog/SkeletonLoader";
import NewSeason from "./NewSeason";
import {useRouter} from "next/router";
import EnableSeasons from "./EnableSeason";
import UpdateSeasons from "./UpdateSeason";
import RoundSpinner from "../../../components/Utility/RoundSpinner";
import ErrorPage from "../../../components/Utility/ErrorPage";
import TimeDisplay from "../../../components/Utility/TimeFormatter";

const Avatar = () => {
    return (
        <img src={`/layout/images/next1.png`} width="25px" height={'25px'} alt="logo"/>
    )
}





const SeasonList = () => {
    const router = useRouter();
    const [visible, setVisible] = useState<boolean>(false);

    const [updates, setUpdates] = useState<boolean>(false);
    const [updateDetails, setUpdateDetails] = useState(null);

    const toast = useRef(null);
    const Title = "Update Next Najia Season"
    const title = "Next Najia Season"

    const {data, loading, error}: any = useQuery(GET_SEASONS, {
        // fetchPolicy: 'cache-and-network',
        fetchPolicy: 'network-only',
    })


    const handleCreate = () => {
        setVisible(true)
    }

    const Update = ({details}:any) => {
        const handleUpdate = (details:any) => {
            setUpdateDetails(details);
            setUpdates(true)
        }

        return (
        <div>

                <Button
                    className="bg-transparent text-indigo-600 text-sm gap-1 px-1   border-none cursor-pointer"
                    icon="pi pi-pencil text-xs"
                    aria-controls="popup_menu_right" aria-haspopup
                    onClick={() => handleUpdate(details)}
                >update season</Button>


        </div>

    )
    }

    const Configure = ({seasonId}: any) => {
        return (
                <Button
                    className="bg-transparent text-orange-600 text-sm gap-1 px-1   border-none cursor-pointer"
                    icon="pi pi-arrow-circle-right text-xs"
                    aria-controls="popup_menu_right" aria-haspopup
                    onClick={() => {
                        router.push(`/dashboard/season/${seasonId}/housemates`);;
                    }}
                >view season</Button>


        )
    }

    const Status = ({seasonId}: any) => {
        return (
            <div className="">
                {seasonId?.isActive === true ? (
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

    return (
        <div>
            {loading ? ( <RoundSpinner /> ) : error ? ( <ErrorPage Error={error} /> ) : (
                <div>
                    <Toast ref={toast}/>
                    <div className="surface-ground">
                        <div className="grid">
                            <div className="col-12 lg:col-4 p-3" >
                                <div style={{borderTop:"3px solid #633889", borderRadius:"10px"}}
                                    className="p-3 border-round shadow-2 flex align-items-center surface-card">
                                    <div style={{width: '30px', height: '30px', borderRadius: '10px'}}
                                         className="bg-purple-100 inline-flex align-items-center justify-content-center mr-3">
                                        <i className="pi pi-shield text-purple-900 text-2xl"></i>
                                    </div>
                                    <div>

                                <span
                                    className="text-900 text-xl font-medium mb-2">{data?.getAllSeasons?.length || 0} </span>
                                        <p className="mt-1 mb-0 text-600 font-medium text-sm">Next Najia
                                            Seasons</p>
                                    </div>
                                    <div className="ml-auto">
                                        <Button icon="pi pi-ellipsis-v"
                                                className="p-button-text p-button-plain p-button-rounded"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="card mb-4">
                            <h4>Listing the Next Naija Couple Seasons</h4>
                            <p>
                                create and list the upcoming seasons for Next Najia Couple.
                                Make sure to include key details such as season title, season description and
                                any special
                                features or
                                events planned for each season.
                                This will help maintain engagement for each Season.

                            </p>
                        </div>
                    </div>
                    <div className="bg-gray-50">
                        <div className="flex pt-3 mb-2 justify-content-end">
                            <Button icon="pi pi-image" className="text-xs mr-3" label="Create New Season"
                                    onClick={handleCreate}/>
                        </div>

                    <DataTable className="text-sm" value={data?.getAllSeasons}
                               tableStyle={{minWidth: '50rem'}}
                               rows={6} paginator responsiveLayout="scroll">

                        <Column field="code" header="Icon" body={<Avatar/>} style={{width: "10%"}}/>
                        <Column field="title" header="Season Title"/>
                        <Column field="update" header="Update Season"
                                body={(rowData: any) => <Update details={rowData}/>}/>

                        <Column field="isActive" header="Season Status"
                                body={(rowData) => <Status seasonId={rowData}/>}/>

                        {/*<Column field="Date" header="Season Date" body={(rowData) => <DateAndTimeRow rowData={rowData}/>}/>*/}
                        <Column field="Date" header="Season Date" body={(rowData) =>  <TimeDisplay createdAt={rowData?.createdAt} />}/>


                        <Column field="_id" header="Season Housemates"
                                body={(rowData) => <Configure seasonId={rowData?._id}/>}/>

                    </DataTable>
                    </div>
                    <NewSeason visible={visible} setVisible={setVisible} title={title}/>
                    <UpdateSeasons visible={updates} setVisible={setUpdates} title={Title}
                                   updateDetails={updateDetails}/>

                </div>
            )}

        </div>


    )
}


export default SeasonList