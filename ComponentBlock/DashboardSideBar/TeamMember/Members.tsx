import {Button} from "primereact/button";
import {DataTable} from "primereact/datatable";
import {Column} from "primereact/column";
import React, {useEffect, useRef, useState} from "react";
import {Toast} from "primereact/toast";
import { GET_STAFFS} from "../../../components/GraphQl/Query";
import {useQuery} from "@apollo/client";
import {TableLoading} from "../../../components/Dialog/SkeletonLoader";
import {useRouter} from "next/router";
import {Dropdown} from "primereact/dropdown";
import RoundSpinner from "../../../components/Utility/RoundSpinner";
import ErrorPage from "../../../components/Utility/ErrorPage";


const sortOptions = [
    { name: 'user', value: 'user' },
    { name: 'staff', value: 'staff' },
    { name: 'admin', value: 'admin' },
];


const Avatar = () => {
    return (
        <img src={`/layout/images/next1.png`} width="25px" height={'25px'} alt="logo"/>
    )
}





const TeamMemberList = () => {
    const router = useRouter();
    const [visible, setVisible] = useState<boolean>(false);
    const [expandedRows, setExpandedRows] = useState<any>([]);
    const [sortKey, setSortKey] = useState('admin');



    const {data, loading, error}: any = useQuery(GET_STAFFS, {
        // fetchPolicy: 'cache-and-network',
        fetchPolicy: 'network-only',
        variables: {role: sortKey,  page: 1, limit: 20}
    })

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

    const onSortChange = (e:any) => {
        setSortKey(e.value);
    };

    const Configure = ({permission}: any) => {
        return (
            <Button
                className="bg-transparent text-orange-600 text-sm gap-1 px-1   border-none cursor-pointer"
                icon="pi pi-arrow-circle-right text-xs"
                aria-controls="popup_menu_right" aria-haspopup
                onClick={() => {
                    router.push(`/dashboard/team/${permission}`);;
                }}
            >update permission</Button>


        )
    }

    const header = <div className="flex mt-0 mb-2 justify-content-between">
        <Button icon="pi pi-server" label="Next 9Ja Team Team Members"
                className="text-orange-600 bg-transparent border-none"/>

        <Dropdown value={sortKey} options={sortOptions} optionLabel="name"
                  placeholder="Sort HouseMate"
                  onChange={onSortChange}
        />
    </div>


    const rowExpansionTemplate = (data: any) => {

        return (
            <div className="orders-subtable m-3">
                {data.role === "admin" ? (
                    <div className="ml-4 card mb-3 bg-gray-50">
                        <h2> Un-Restricted Access</h2>
                        <span>
                            Un-Restricted Access provides unlimited entry to resources or content without any limitations, ensuring seamless and open availability for Admin.
                        </span>
                    </div>) : (
                    <ul className="capitalize">
                        {data?.permissionGroups.map((permission: any, index: number) => (
                            <div key={permission._id}>
                            <div className="pb-3 capitalize text-900" >
                                    <h6 className="font-bold text-indigo-800">Permission Group Title:</h6>
                                    <p className="font-normal">{permission.title}</p>
                                    <h6 className="font-bold text-indigo-800">Permission Group Description:</h6>
                                    <p>{permission.description}</p>
                                </div>


                                {permission.permissions.map((permission: any, permIndex: number) => (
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
                    <div className="surface-ground">
                        <div className="card mb-3">
                            <h4>Team Members/Staff List</h4>
                            <p>
                                The list of our dedicated team members and staff.
                                Each member plays a vital role in the success of our organization.
                                This list includes their names, email, and role information
                                to ensure effective communication and collaboration within the team.
                            </p>
                        </div>
                        <div className="grid">


                            <div className="col-12 lg:col-4 p-3">
                                <div className="p-3 border-round shadow-2 flex align-items-center surface-card">
                                    <div style={{width: '30px', height: '30px', borderRadius: '10px'}}
                                         className="bg-teal-100 inline-flex align-items-center justify-content-center mr-3">
                                        <i className="pi pi-shield text-teal-600 text-2xl"></i>
                                    </div>
                                    <div>

                                <span
                                    className="text-900 text-xl font-medium mb-2">{data?.getAllStaff?.length} </span>
                                        <p className="mt-1 mb-0 text-600 font-medium text-sm">Team-Members</p>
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


                                <DataTable className="text-sm " value={data?.getAllStaff}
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
                                    <Column field="phoneNumber" header="Phone Number"/>
                                    <Column field="role" header="Permission"/>
                                    <Column field="_id" header="Permission"
                                            body={(rowData) => <Configure permission={rowData?._id}/>}/>
                                </DataTable>


                    </div>
                </div>
            )}

        </div>

    )
}


export default TeamMemberList