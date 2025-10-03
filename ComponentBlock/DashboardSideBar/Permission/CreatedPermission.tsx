import {Button} from "primereact/button";
import {DataTable} from "primereact/datatable";
import {Column} from "primereact/column";
import React, {useEffect, useRef, useState} from "react";
import {Toast} from "primereact/toast";
import {GET_CREATED_PERMISSION_GROUP, GET_SEASONS} from "../../../components/GraphQl/Query";
import {useQuery} from "@apollo/client";
import {TableLoading} from "../../../components/Dialog/SkeletonLoader";
import {useRouter} from "next/router";



const Avatar = () => {
    return (
        <img src={`/layout/images/next1.png`} width="25px" height={'25px'} alt="logo"/>
    )
}





const CreatedPermission = () => {
    const router = useRouter();

    const [expandedRows, setExpandedRows] = useState<any>([]);
    const [allExpanded, setAllExpanded] = useState(false);

    const toast = useRef(null);
    const title = "Update Admin Permission"


    const {data, loading}  = useQuery(GET_CREATED_PERMISSION_GROUP, {
        fetchPolicy: 'network-only'
        // fetchPolicy: 'cache-and-network'

    })

    const Configure = ({permissionId}: any) => {
        return (

            <div>
                <Button
                    className="bg-transparent text-orange-600 text-sm gap-1 px-1   border-none cursor-pointer"
                    icon="pi pi-cog"
                    aria-controls="popup_menu_right" aria-haspopup
                    onClick={() => {
                        router.push(`/dashboard/permission/${permissionId}/update`);;
                    }}
                >update</Button>
            </div>

        )
    }

    const header = <Button icon="pi pi-server" label=" Permissions Group" className="text-orange-600 bg-transparent border-none" />;


    return (
        <div>
            <div>
                <Toast ref={toast}/>
                <div className="card mb-3">
                    <h4>Permissions</h4>
                    <p>
                        Admin assign permissions to staff and team members to ensure they have
                        the appropriate access and tools to perform their tasks efficiently.
                    </p>
                </div>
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
                                    className="text-900 text-xl font-medium mb-2">{data?.getAllPermissionGroups?.length || 0} </span>
                                    <p className="mt-1 mb-0 text-600 font-medium text-sm"> Admin Permissions</p>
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

                {
                    loading ? (
                        <TableLoading/>
                    ) : (

                        <DataTable className="text-sm capitalize" value={data?.getAllPermissionGroups}
                                   tableStyle={{minWidth: '50rem'}}
                                   rows={6} paginator responsiveLayout="scroll"
                                   expandedRows={expandedRows}
                                   onRowToggle={(e) => setExpandedRows(e.data)}
                                   dataKey="_id" header={header}
                                   rowExpansionTemplate={(data: any) => (
                                       <div className="orders-subtable m-3">
                                           <ul className="capitalize">
                                               <h5>Permissions for {data.title}</h5>
                                               {data.permissions.map((permission: any) => (
                                                   <li className="pb-3 capitalize text-900" key={permission._id}>
                                                       <span>{permission.title}</span>: <span>{permission.description}</span>
                                                   </li>
                                               ))}
                                           </ul>
                                       </div>
                                   )}>


                            <Column expander style={{width: '3em'}}/>
                            <Column field="code" header="Icon" body={<Avatar/>}/>
                            <Column field="title" header=" Title"/>
                            <Column field="description" header="Permission Description"/>
                            <Column field="_id" header="Permission" body={(rowData) => <Configure permissionId={rowData?._id}/>}/>
                        </DataTable>
                    )}


            </div>
        </div>


    )
}


export default CreatedPermission