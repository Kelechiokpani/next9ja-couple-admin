import {Button} from "primereact/button";
import {DataTable} from "primereact/datatable";
import {Column} from "primereact/column";
import React, {useEffect, useRef, useState} from "react";
import {Toast} from "primereact/toast";
import {
    GET_INVITED_MEMBERS,

} from "../../../components/GraphQl/Query";
import {gql, useQuery} from "@apollo/client";
import {useRouter} from "next/router";
import ResendInvite from "./Re-SendInvite";
import ErrorPage from "../../../components/Utility/ErrorPage";
import RoundSpinner from "../../../components/Utility/RoundSpinner";



const Avatar = () => {
    return (
        <img src={`/layout/images/next1.png`} width="25px" height={'25px'} alt="logo"/>
    )
}





const InvitedMemberList = () => {
    const router = useRouter();
    const [visible, setVisible] = useState<boolean>(false);
    const [expandedRows, setExpandedRows] = useState<any>([]);

    const toast = useRef(null);
    const title = "Send Team Invitation"
    const Title = "Assign Permission To Team Member"


    const {data, loading, error}: any = useQuery(GET_INVITED_MEMBERS, {
        // fetchPolicy: 'cache-and-network',
        fetchPolicy: 'network-only',
    })



    const handleCreate = () => {
        setVisible(true)
    }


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




    const header = <Button icon="pi pi-server" label="Next 9Ja Invited Team Member " className="text-orange-600 bg-transparent border-none" />;

    const rowExpansionTemplate = (data: any) => {
        return (
            <div className="orders-subtable m-3">
                {data.role === "admin" ? (
                    <div className="ml-4 card mb-3 bg-gray-50">
                        <h2> Un-Restricted Access</h2>
                    </div>):(
                <ul className="capitalize">
                    {data?.permissionGroups?.map((permission: any, index:number) => (
                        <div key={permission?._id}>
                            <div className="pb-3 capitalize text-900" >
                                <h6 className="font-bold text-indigo-800">Permission Group Title:</h6>
                                <p className="font-normal">{permission.title}</p>
                                <h6 className="font-bold text-indigo-800">Permission Group Description:</h6>
                                <p>{permission.description}</p>
                            </div>


                            {permission?.permissions?.map((permission: any, permIndex: number) => (
                                <div className="ml-4 card mb-3 bg-gray-50" key={permission._id}>
                                    <p className="font-bold text-md">{index + 1}.{permIndex + 1} Permission</p>
                                    <li>
                                        <p className="font-bold text-indigo-800 mb-1">Title:</p>
                                        <p className="font-normal ml-2">{permission.title}</p>
                                    </li>
                                    <li>
                                        <p className="font-bold text-indigo-800 mb-1">Description:</p>
                                        <p>{permission.description}</p>
                                    </li>
                                </div>
                            ))}
                        </div>

                    ))}
                </ul>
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

                            <div className="col-12 lg:col-4 p-3">
                                <div className="p-3 border-round shadow-2 flex align-items-center surface-card">
                                    <div style={{width: '30px', height: '30px', borderRadius: '10px'}}
                                         className="bg-teal-100 inline-flex align-items-center justify-content-center mr-3">
                                        <i className="pi pi-shield text-teal-600 text-2xl"></i>
                                    </div>
                                    <div>

                                <span
                                    className="text-900 text-xl font-medium mb-2">{data?.getAllInvitedMember?.length} </span>
                                        <p className="mt-1 mb-0 text-600 font-medium text-sm">Invited
                                            Team-Members</p>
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

                    <div>

                        <DataTable className="text-sm " value={data?.getAllInvitedMember}
                                   tableStyle={{minWidth: '50rem'}}
                                   rows={6} paginator responsiveLayout="scroll"
                                   expandedRows={expandedRows}
                                   onRowToggle={(e) => setExpandedRows(e.data)}
                                   dataKey="_id" header={header}
                                   rowExpansionTemplate={rowExpansionTemplate}
                        >

                            <Column expander style={{width: '3em'}}/>
                            <Column field="code" header="Icon" body={<Avatar/>} style={{width: "10%"}}/>
                            <Column field="role" header="Role"/>
                            <Column field="email" header="Email"/>
                            <Column field="role" header="Role"/>
                            <Column field="invite" header="Resend Invite"
                                    body={(rowData) => <ResendInvite rowData={rowData}/>}/>
                            {/*<Column field="Date" header="Date" body={(rowData) => <DateAndTimeRow rowData={rowData}/>}/>*/}

                        </DataTable>

                    </div>

                </div>

            )}

        </div>

    )
}


export default InvitedMemberList