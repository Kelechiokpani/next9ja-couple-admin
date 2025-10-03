import React, {useState, useRef} from 'react';
import { PickList } from 'primereact/picklist';
import {gql, useMutation, useQuery} from "@apollo/client";
import {CardSkeleton} from "../../../components/Dialog/SkeletonLoader";
import {InputTextarea} from "primereact/inputtextarea";
import {InputText} from "primereact/inputtext";
import {Button} from "primereact/button";
import {useFormik} from "formik";
import {Toast} from "primereact/toast";
import {useRouter} from "next/router";
import ErrorPage from "../../../components/Utility/ErrorPage";
import RoundSpinner from "../../../components/Utility/RoundSpinner";


const UPDATE_PERMISSION_GROUP = gql`
    mutation UpdatePermissionGroup($permissionGroupId: ID!, $permissions: [String!]!, $descriptions: String, $title: String) {
        updatePermissionGroup(permissionGroupId: $permissionGroupId, permissions: $permissions, descriptions: $descriptions, title: $title)
    }
`;

const GetPermissionsForConfig = gql`
    query GetPermissionsForConfig($permissionGroupId: ID!) {
        getAllDefaultPermissions {
            _id
            description
            title
            disable
        }
        getPermissionGroupById(permissionGroupId: $permissionGroupId) {
            _id
            title
            description
            permissions {
                _id
                description
                title
                disable
            }
        }
    }
`



const UpdatePermission =( )=> {
    const [source, setSource] = useState([]);
    const [target, setTarget] = useState([]);

    const [permission, setPermission] = useState([]);
    const toast = useRef<any | null>(null);

    const router = useRouter();
    const { permissionId} = router?.query


    const [UpdatePermissionGroup, {loading}] = useMutation<any>(UPDATE_PERMISSION_GROUP, {
        awaitRefetchQueries: true,
        refetchQueries: [{query: GetPermissionsForConfig, variables:{permissionGroupId:permissionId} } ],
        onCompleted: (data) => {
            toast.current.show({
                severity: 'success',
                summary: 'success',
                detail: `${data?.updatePermissionGroup}`,
                life: 10000
            });
            formik.resetForm();
            // setTarget([])
        }
    });


    const { data, loading: permissionsLoading, error } = useQuery(GetPermissionsForConfig, {
        // fetchPolicy: 'cache-and-network',
        fetchPolicy: 'network-only',
        variables: { permissionGroupId: permissionId },
        onCompleted: (data) => {
            const defaultPermissions = data.getAllDefaultPermissions;
            const singlePermissions = data.getPermissionGroupById.permissions;
            const filteredPermissions = defaultPermissions.filter((defaultPermission: any) =>
                !singlePermissions.some((singlePermission: any) => singlePermission._id === defaultPermission._id)
            );

            setSource(filteredPermissions);
            setTarget(singlePermissions);
            formik.resetForm({
                values: {
                    permissionGroupId:permissionId,
                    title: data?.getPermissionGroupById?.title || "",
                    permissions: [],
                    description: data?.getPermissionGroupById?.description || "",
                }
            });
        }
    });


    const onChange = (event:any) => {
        setSource(event.source);
        setTarget(event.target);

        const targetIds = event.target.map((item: any) => item._id);
        setPermission(targetIds)
        formik.setFieldValue('permissions', targetIds);
    };



    const ItemTemplate = (item: any) => {
        return (
            <div key={item._id} className="flex flex-wrap p-2 align-items-center gap-3">
                <img className="w-3rem flex-shrink-0 border-round"
                     src={`/layout/images/next1.png`}  alt="logo"/>

                <div className="flex-1 flex flex-column gap-2">
                    <span className="font-bold capitalize">{item.title}</span>
                    <div className="flex align-items-center gap-2 text-sm">
                        <span>{item.description}</span>
                    </div>
                </div>
            </div>
        );
    };


    const formik = useFormik({
        initialValues: {
            permissionGroupId:permissionId,
            title: "",
            permissions: [],
            description: "",
        },

        onSubmit: async (values) => {
            if (!values.title || !values.description || values.permissions.length === 0) {
                toast.current.show({
                    severity: 'error',
                    summary: 'Validation Error',
                    detail: "Please fill in all required fields",
                    life: 3000,
                });
                return;
            }
            try {
             await UpdatePermissionGroup({
                    variables: {
                        permissionGroupId:permissionId,
                        title: values.title,
                        permissions: values.permissions,
                        description: values.description,
                    }
                })
            } catch (error: any) {
                console.log(error, "error")
            }

        }
    });


    const Back = ()=>{
        router.push(`/dashboard/permission`);
    }

    return (
        <div>
            {permissionsLoading ? ( <RoundSpinner /> ) : error ? ( <ErrorPage Error={error} /> ) : (

                <div className="surface-overlay px-4 lg:px-6 py-4 px-4 lg:px-6">
                    <p className="font-bold cursor-pointer" onClick={Back}>
                        <i
                            className="pi pi-arrow-circle-left font-bold "
                            style={{fontSize: '1rem'}}></i>
                        <span className="font-bold ml-1 capitalize">Back</span>
                    </p>
                    <Toast ref={toast}/>
                    <p className=" text-900 text-2xl font-bold mr-2 mb-1 md:mb-5">Update Permission</p>

                    <div className="grid formgrid p-fluid">
                        <div className="text-900 field mb-2 col-12 md:col-12">
                            <div className="field mb-4 col-12 md:col-12">
                                <label htmlFor="title">Permission Title</label>
                                <InputText id="title"
                                           name="title"
                                           value={formik.values.title}
                                           onChange={formik.handleChange}
                                />
                            </div>
                        </div>

                        <div className="p-3">
                            <p className="capitalize"> on the first tab called<span
                                className="font-bold"> Available Permission</span>
                                <br/> click to select any
                                Permission and then click button to move it to the next tab called <span
                                    className="font-bold">Selected Permission</span>
                            </p>
                            {permissionsLoading ? <CardSkeleton/> :
                                <PickList dataKey="_id" source={source} target={target} onChange={onChange}
                                          itemTemplate={ItemTemplate}
                                          filter filterBy="title"
                                    // breakpoint="1280px"
                                    // breakpoint="768px"
                                          breakpoint="1024px"
                                          sourceHeader="Available Permission"
                                          targetHeader="Selected Permission"
                                          sourceStyle={{height: '24rem'}}
                                          targetStyle={{height: '24rem'}}
                                          sourceFilterPlaceholder="Search by name"
                                          targetFilterPlaceholder="Search by name"

                                          showSourceControls={false}
                                          showTargetControls={false}

                                />}
                        </div>

                        <div className="text-900 field mt-4 mb-4 col-12 md:col-12">
                            <div className="field mb-4 col-12 md:col-12">
                                <label htmlFor="description">Permission Description</label>
                                <InputTextarea id="description" name="description"
                                               value={formik.values.description}
                                               onChange={formik.handleChange}/>
                            </div>
                        </div>

                        <div className="col-12 flex justify-content-end">
                            <Button type="button"
                                    onClick={() => formik.handleSubmit()}
                                    label={loading ? 'Please Wait' : 'update permission group'}
                                    icon="pi pi-cloud-upload"
                                    className="w-auto mt-3  border-none"
                            />
                        </div>
                    </div>

                </div>
            )}


        </div>

    );
}


export default UpdatePermission