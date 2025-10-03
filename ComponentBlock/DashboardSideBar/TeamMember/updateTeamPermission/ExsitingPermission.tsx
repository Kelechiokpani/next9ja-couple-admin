import React from "react";

export const ExistingPermission = ({data}: any) => {
    console.log(data, "data")
    return (
        <div className="orders-subtable m-3">
            {data?.role === "admin" ? (
                <div className="ml-4 card mb-3 bg-indigo-100">
                    <h2 className="text-indigo-800"> Un-Restricted Access</h2>
                    <span>
                            Un-Restricted Access provides unlimited entry to resources or content without any limitations, ensuring seamless and open availability for Admin.
                        </span>
                </div>) : (
                <ul className="capitalize">
                    {data?.permissionGroups?.map((permission: any, index: number) => (
                        <div key={permission._id}>
                            <div className="pb-3 capitalize text-900" >
                                <h6 className="font-bold text-indigo-800">Permission Group Title:</h6>
                                <p className="font-normal">{permission?.title}</p>
                                <h6 className="font-bold text-indigo-800">Permission Group Description:</h6>
                                <p>{permission?.description}</p>
                            </div>
                            {permission?.permissions.map((permission: any, permIndex: number) => (
                                <div className="ml-4 card mb-3 bg-gray-50" key={permission._id}>
                                    <p className="font-bold text-md">{index + 1}.{permIndex + 1} Permission</p>
                                    <li>
                                        <p className="font-bold text-indigo-800 mb-1">Title:</p>
                                        <p className="font-normal ml-2">{permission?.title}</p>
                                    </li>
                                    <li>
                                        <p className="font-bold text-indigo-800 mb-1">Description:</p>
                                        <p>{permission?.description}</p>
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