import {Button} from "primereact/button";
import {DataTable} from "primereact/datatable";
import {Column} from "primereact/column";
import React, {useEffect, useRef, useState} from "react";
import {Toast} from "primereact/toast";
import {gql, useQuery} from "@apollo/client";
import {useRouter} from "next/router";
import RoundSpinner from "../../../components/Utility/RoundSpinner";
import ErrorPage from "../../../components/Utility/ErrorPage";
import NewAppVersion from "./CreateAppVersion";
import TimeDisplay from "../../../components/Utility/TimeFormatter";
import UpdateAppVersion from "./UpdateAppVersion";




export const GET_APP_VERSION = gql`
    query GetAllVersion {
        getAllVersion {
            platform
            version
            minimumVersion
            forceUpdate
            updatedAt
            createdAt
        }
    }
`

const Avatar = () => {
    return (
        <img src={`/layout/images/next1.png`} width="25px" height={'25px'} alt="logo"/>
    )
}





const AppVersionList = () => {
    const router = useRouter();
    const [visible, setVisible] = useState<boolean>(false);
    const [updates, setUpdates] = useState<boolean>(false);

    const [updateDetails, setUpdateDetails] = useState(null);

    const toast = useRef(null);
    const Title = "Update Next Najia App Version"
    const title = "Next Najia Season"

    const {data, loading, error}: any = useQuery(GET_APP_VERSION, {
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
                >update version</Button>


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
                    // setVisible(true)
                    // router.push(`/dashboard/season/${seasonId}/housemates`);;
                }}
            >Update Version</Button>


        )
    }

    const Status = () => {
        return (
            <div className="">
                    <Button
                        className=" bg-transparent text-green-500 text-sm font-bold gap-1 px-1 border-none"
                        icon="pi pi-bolt"
                        aria-controls="popup_menu_right" aria-haspopup
                    >active</Button>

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
                <div className="text-sm pl-2">{time}</div>
                {/*<div className="pl-3">{rowData?.templateName}</div>*/}
            </div>
        );
    };


    return (
        <div>
            {loading ? ( <RoundSpinner /> ) : error ? ( <ErrorPage Error={error} /> ) : (
                <div>
                    <Toast ref={toast}/>

                    <div className="bg-gray-50">

                        <div className="flex pt-3 mb-2 justify-content-end">
                            <Button icon="pi pi-image" className="text-xs mr-3" label="Create New App Version"
                                    onClick={handleCreate}/>
                        </div>

                        <DataTable className="text-sm" value={data?.getAllVersion}
                                   tableStyle={{minWidth: '50rem'}}
                                   rows={6} paginator responsiveLayout="scroll">

                            <Column field="code" header="Icon" body={<Avatar/>} style={{width: "10%"}}/>
                            <Column field="platform" header="Platform"/>
                            <Column field="version" header="App Version"/>
                            <Column field="minimumVersion" header="Minimum Version"/>
                            <Column  header="Status" body={(rowData) => <Status/>}/>
                            {/*<Column  header="Update Version" body={(rowData) => <Configure/>}/>*/}

                            <Column field="update" header="Update Version"
                                    body={(rowData: any) => <Update details={rowData}/>}/>

                            <Column field="Date" header="Date" body={(rowData) =>  <TimeDisplay createdAt={rowData?.createdAt} />}/>

                        </DataTable>
                    </div>

                    <NewAppVersion version={data?.getAllVersion} visible={visible} setVisible={setVisible} title={title}/>

                    <UpdateAppVersion version={data?.getAllVersion} visible={updates} setVisible={setUpdates} title={Title}
                                   updateDetails={updateDetails}/>
                </div>
            )}

        </div>


    )
}


export default AppVersionList