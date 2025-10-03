import React, { useState } from "react";
import { Button } from 'primereact/button';
import {DataTable} from "primereact/datatable";
import {Column} from "primereact/column";

 const InviteDialog =({permission, role})=> {
     const [expandedRows, setExpandedRows] = useState<any>([]);
     const header = <Button icon="pi pi-server" label={`${permission.length} Selected Permission`} className="text-orange-600 text-sm bg-transparent border-none" />;



    return (
        <div className="">
            <div className="col-6 md:col-12">
                {role === "admin" ? (
                    <div className="ml-4 card mb-3 py-6 bg-gray-50">
                        <h2> Un-Restricted Access</h2>
                    </div>
                ) : (
                    <DataTable className="text-sm capitalize" value={permission}
                               rows={4} paginator responsiveLayout="scroll"
                               expandedRows={expandedRows}
                               onRowToggle={(e) => setExpandedRows(e.data)}
                               dataKey="_id" header={header}
                               rowExpansionTemplate={(data: any) => (
                                   <div className="orders-subtable m-3">
                                       <ul className="capitalize">
                                           <h5>Permissions for {data.title}</h5>
                                           {data.permissions.map((permission: any) => (
                                               <li className="pb-3 capitalize text-900" key={permission?._id}>
                                                   <span>{permission.title}</span>: <span>{permission?.description}</span>
                                               </li>
                                           ))}
                                       </ul>
                                   </div>
                               )}>
                        <Column expander style={{width: '3em'}}/>
                        <Column field="title" header=" Permission Group & Details"/>
                    </DataTable>
                )}

            </div>


        </div>
    )
 }

export default InviteDialog