import {gql, useMutation, useQuery} from "@apollo/client";
import {
    GET_CREATED_PERMISSION_GROUP,
    GET_DEFAULT_PERMISSION,
    GET_STAFFS_BY_ID
} from "../../../../components/GraphQl/Query";
import {useRouter} from "next/router";
import React, {useEffect, useRef, useState} from "react";
import {useFormik} from "formik";
import {Toast} from "primereact/toast";
import {CardSkeleton} from "../../../../components/Dialog/SkeletonLoader";
import {PickList} from "primereact/picklist";
import {Dropdown} from "primereact/dropdown";
import {Button} from "primereact/button";
import * as Yup from "yup";
import {ExistingPermission} from "./ExsitingPermission";




const validationSchema = Yup.object({
    role: Yup.string().required('user Role is Required'),
});




const UPDATE_STAFF_PERMISSION = gql`
    mutation UpdateUserRoleAndPermission($permissions: [String]!, $userId: ID!, $role: String) {
        updateUserRoleAndPermission(permissions: $permissions, userId: $userId, role: $role)
    }
`;

const ROLE = [
    { name: "Staff", value: "staff" },
    { name: "Admin", value: "admin" },
];




const UpdateTeamPermission =() =>{
    const router = useRouter();
    const {permission} = router.query
    const toast = useRef<any | null>(null);
    const [source, setSource] = useState([]);
    const [target, setTarget] = useState([]);

    const [UpdateUserRoleAndPermission, {loading}] = useMutation<any>(UPDATE_STAFF_PERMISSION, {
        awaitRefetchQueries: true,
        refetchQueries: [{query: GET_STAFFS_BY_ID, variables:{userId: permission} } ],
        onCompleted: (data) => {
            console.log(data, "update")
            toast.current.show({
                severity: 'success',
                summary: 'success',
                detail: `${data?.updateUserRoleAndPermission}`,
                life: 10000
            });
            formik.resetForm();
            setTarget([])
        }
    });


    const {data:staff, error}: any = useQuery(GET_STAFFS_BY_ID, {
        // fetchPolicy: 'cache-and-network',
        fetchPolicy: 'network-only',
        variables: {userId: permission}
    })


    const {data, loading:PermissionLoading}: any = useQuery(GET_CREATED_PERMISSION_GROUP, {
        fetchPolicy: 'network-only',
        // fetchPolicy: 'cache-and-network',
        variables: {userId: permission},
        onCompleted: (data) => {

        }
    })

    useEffect(() => {
        if (data && staff) {
            const defaultPermissions = data?.getAllPermissionGroups;
            const singlePermissions = staff?.getUserById?.permissionGroups;

            const filteredPermissions = singlePermissions?.filter((singlePermission: any) =>
                !defaultPermissions?.some((defaultPermission: any) => defaultPermission._id === singlePermission._id)
            );

            // const filteredPermissions = defaultPermissions?.filter((defaultPermission: any) =>
            //     !singlePermissions?.some((singlePermission: any) => singlePermission._id === defaultPermission._id)
            // );

            setSource(defaultPermissions);
            setTarget(singlePermissions);
        }
    }, [data, staff]);



    const onChange = (event: any) => {
        setSource(event.source);
        setTarget(event.target);
        const targetIds = event.target.map((item: any) => item._id);
        formik.setFieldValue('permissions', targetIds);
    };


    const ItemTemplate = (item: any) => {
        return (
            <div key={item._id} className="flex flex-wrap p-2 align-items-center gap-3">
                <img className="w-3rem flex-shrink-0 border-round"
                     src={`/layout/images/next1.png`}  alt="logo" width={40} height={40}/>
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
            userId:permission,
            role: "",
            permissions: [],
        },
        validationSchema: validationSchema,
        onSubmit: async (values) => {
            try {
                await UpdateUserRoleAndPermission({
                    variables: {
                        userId:permission,
                        role: values.role,
                        permissions: values.permissions,
                    }
                })
            } catch (error: any) {
                console.log(error, "error")
            }

        }
    });


    const Back = ()=>{
        router.push(`/dashboard/team`);
    }


    return (
        <div>
            <Toast ref={toast}/>
            <div className="surface-overlay px-4 lg:px-6 py-4 px-4 lg:px-6">
                <p className="font-bold cursor-pointer" onClick={Back}>
                    <i
                        className="pi pi-arrow-circle-left font-bold "
                        style={{fontSize: '1rem'}}></i>
                    <span className="font-bold ml-1 capitalize">Back</span>
                </p>

                <p className=" text-900 text-2xl font-bold ml-4 mb-1  md:mb-5">Update User Permission Group</p>
                <div className="grid formgrid p-fluid m-2 ">
                    <div className="field mb-4 col-12 md:col-6">
                        <label htmlFor="role" className="font-medium text-900">Account Role</label>
                        <Dropdown
                            type="text"
                            id="role"
                            name="role"
                            value={formik.values.role}
                            onBlur={formik.handleBlur}
                            options={ROLE}
                            optionLabel='name'
                            onChange={(e: any) => {
                                formik.setFieldValue('role', e.value);
                            }}
                            placeholder={`${formik.values.role} Account Role`}
                            className={`w-full text-900 border-round-lg border-1 outline-none text-md  ${formik.errors.role && formik.touched.role ? 'border-red-500' : 'border-400'}`}
                        />
                        {formik.touched.role && formik.errors.role && (
                            <div className="text-red-500 text-xs mt-2">{formik.errors.role}</div>
                        )}
                    </div>
                </div>

                {formik.values.role === "staff" ? (
                    <div className="p-3">
                        <p className="capitalize"> on the first tab called<span
                            className="font-bold"> Permission Group</span>
                            <br/> click to select any
                            Permission and then click button to move it to the next tab called <span
                                className="font-bold">Permission Groups Assigned To Staff</span>
                        </p>
                        {PermissionLoading ? <CardSkeleton/> :
                            <PickList dataKey="_id" source={source} target={target} onChange={onChange}
                                      itemTemplate={ItemTemplate}
                                      filter filterBy="title"
                                // breakpoint="1280px"
                                // breakpoint="768px"
                                      breakpoint="1024px"
                                      sourceHeader="Permission Groups"
                                      targetHeader="Permission Groups Assigned To Staff"
                                      sourceStyle={{height: '24rem'}}
                                      targetStyle={{height: '24rem'}}
                                      sourceFilterPlaceholder="Search by name"
                                      targetFilterPlaceholder="Search by name"
                                      showSourceControls={false}
                                      showTargetControls={false}

                            />}
                    </div>
                ) : formik.values.role === "admin" ?  (
                    <div className="ml-4 card mb-3 py-4 bg-gray-50">
                      <h2 > Un-Restricted Access</h2>
                        <span>
                            Un-Restricted Access provides unlimited entry to resources or content without any limitations, ensuring seamless and open availability for Admin.
                        </span>
                      </div>
                ) : (
                    <div className=" card mb-3 py-4 bg-gray-50">
                        <h6> Existing User Permission Access</h6>
                        <ExistingPermission data={staff?.getUserById}/>
                    </div>
                )}

                <div className="col-12 flex justify-content-end">
                    <Button type="button"
                            onClick={() => formik.handleSubmit()}
                            label={loading ? 'Please Wait' : 'Update'}
                            icon="pi pi-cloud-upload"
                            className="w-auto mt-3  border-none" autoFocus
                    />

                </div>
            </div>
        </div>
    )
}


export default UpdateTeamPermission