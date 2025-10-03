import React, {useRef, useState} from "react";
import {gql, useMutation, useQuery} from "@apollo/client";
import {Toast} from "primereact/toast";
import {useFormik} from "formik";
import {useRouter} from "next/router";
import {GET_CREATED_PERMISSION_GROUP, GET_INVITED_MEMBERS} from "../../../components/GraphQl/Query";
import {InputText} from "primereact/inputtext";
import {Dropdown} from "primereact/dropdown";
import {Button} from "primereact/button";
import {MultiSelect} from "primereact/multiselect";
import * as Yup from 'yup';
import Logo from "../../../public/layout/Brand.png"
import Image from "next/image";
import InviteDialog from "./Dialog/InviteDialog";
import { Dialog } from 'primereact/dialog';


const SEND_INVITE = gql`
    mutation SendInvite($data: InviteInput!) {
        sendInvite(data: $data)
    }
`;


 const ROLE = [
    { name: "Staff", value: "staff" },
    { name: "Admin", value: "admin" },
];

const validationSchema = Yup.object({
    email: Yup.string().email('Invalid email address').required('email is required'),
    role: Yup.string().required('user Role is Required'),
});




const NewInvite = ({title}:any)=>{
    const toast = useRef<any>(null);
    const router = useRouter();
    const [permission, SetPermission] = useState([])
    const [expandedRows, setExpandedRows] = useState<any>([]);
    const [visible, setVisible] = useState<boolean>(false);

    const [SendInvite, {loading, error}] = useMutation(SEND_INVITE, {
        refetchQueries: [{query: GET_INVITED_MEMBERS}],
        onCompleted: async (data) => {
            await toast.current.show({
                severity: 'success',
                summary: 'success',
                detail: `${data?.sendInvite}`,
                life: 10000,
            });
            setVisible(false);
            formik.resetForm()
        },
    });


    const {data}: any = useQuery(GET_CREATED_PERMISSION_GROUP, {
        // fetchPolicy: 'cache-and-network'
        fetchPolicy: 'network-only',
    })


    const formik = useFormik({
        initialValues: {
            permissionTitle:"",
            permissionGroups: "",
            email: "",
            role: "",
        },
        validationSchema: validationSchema,
        onSubmit: async (values) => {
            let variables;
            if (values.role === "staff") {
                if (!values.permissionGroups || values.permissionGroups.length === 0) {
                    toast.current.show({
                        severity: "info",
                        summary: "Validation Error",
                        detail: "Please select at least one permission group",
                        life: 1000,
                    });
                    return;
                }
                variables = {
                    data: {
                        permissionGroups: values.permissionGroups,
                        email: values.email,
                        role: values.role,
                    },
                };
            } else if (values.role === "admin") {
                variables = {
                    data: {
                        email: values.email,
                        role: values.role,
                    },
                };
            }
            await SendInvite({
                 variables: variables,
                }).then(({data}) => {
                    console.log(data, 'successful');
                })
        }
    });

    const header = <Button icon="pi pi-server" label={`${permission.length} Selected Permissions`} className="text-orange-600 text-sm bg-transparent border-none" />;

    const panelFooterTemplate = () => {
        const length = formik.values.permissionTitle ? formik.values.permissionTitle.length : 0;

        return (
            <div className="py-2 px-3">
                <b>{length}</b> permission {length > 1 ? '' : ''} selected.
            </div>
        );
    };

    const headerElement = (
        <div className=" align-items-center justify-content-center gap-2">
            <p className="font-bold text-sm white-space-nowrap mb-0 capitalize">Email:<span className="font-normal white-space-nowrap ml-2">{formik.values.email}</span></p>
            <p className="font-bold text-sm white-space-nowrap mt-0 capitalize">Role:<span className="font-normal white-space-nowrap ml-2">{formik.values.role}</span></p>

        </div>
    );

    const footerContent = (
        <div>
        {/*<Button label="Ok" icon="pi pi-check" onClick={() => setVisible(false)} autoFocus />*/}
            <Button type="button"
                    onClick={() => formik.handleSubmit()}
                    label={loading ? 'Please Wait' : 'Confirm Submission'}
                    icon="pi pi-cloud-upload"
                    className="w-auto mt-3  border-none" autoFocus
            />
        </div>
    );


    const handleButtonClick = async () => {
        // await formik.validateForm();
        if (!formik.errors.email && !formik.errors.role && !formik.errors.permissionTitle) {
            setVisible(true);
        } else {
            formik.setTouched({
                email: true,
                role: true,
                permissionTitle: true
            });
        }

    };


    return (

        <div className="grid mt-3  ">
            <Toast ref={toast}/>
            <div className="col-6 card md:col-12">
                <div className="grid capitalize">
                    <div className="col-6 md:col-6">
                        <h4 className="mb-4">Send Invitation with Permission To Staffs</h4>
                        <div className="grid formgrid p-fluid">
                            <div className="field mb-3 col-12 md:col-12">
                                <label htmlFor="service" className="font-medium text-900">Account Email </label>
                                <InputText type="text"
                                           placeholder="Email"
                                           id="email"
                                           name="email"
                                           value={formik.values.email}
                                           onBlur={formik.handleBlur}
                                           onChange={formik.handleChange}
                                           className={`w-full pl-9 pr-3 rounded-lg border-1 outline-none text-md  ${formik.errors.email && formik.touched.email ? 'border-red-500' : 'border-400'}`}
                                />
                                {formik.touched.email && formik.errors.email && (
                                    <div className="text-red-500 text-xs mt-2">{formik.errors.email}</div>
                                )}
                            </div>
                            <div className="field mb-4 col-12 md:col-12">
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
                            {formik.values.role === "staff" && (
                                <div className="field mb-4 col-12 md:col-12">
                                    <label htmlFor="role" className="font-medium text-900">Account Permission</label>

                                    <MultiSelect
                                        filter
                                        type="text"
                                        id="permissionGroups"
                                        name="permissionGroups"
                                        optionLabel="title"
                                        placeholder={'Select Permission Groups'}
                                        panelFooterTemplate={panelFooterTemplate}
                                        value={formik.values.permissionTitle}
                                        options={data?.getAllPermissionGroups}
                                        onChange={(e) => {
                                            formik.setFieldValue('permissionTitle', e.value);
                                            SetPermission(e.value)
                                            const selectedIds = e.value.map((item: any) => item._id);
                                            formik.setFieldValue('permissionGroups', selectedIds);
                                        }}
                                        onBlur={formik.handleBlur}
                                        className="w-full  p-1"
                                        display="chip"
                                    />
                                    {formik.touched.permissionTitle && formik.errors.permissionTitle && (
                                        <div className="text-red-500 text-xs mt-2">{formik.errors.permissionTitle}</div>
                                    )}

                                </div>
                            )}
                            <div className="col-12 flex justify-content-end">
                                <Button label="Submit"
                                        className="w-auto mt-3  border-none ml-4"
                                        icon="pi pi-external-link"
                                        onClick={handleButtonClick}
                                        // onClick={() => setVisible(true)}
                                />

                            </div>

                        </div>

                    </div>
                    <div className="col-6 md:col-6">
                        <Image src={Logo} alt="photo" width={350} height={320}/>
                    </div>
                </div>


            </div>

            <Dialog visible={visible} modal header={headerElement} footer={footerContent} style={{ width: '45rem' }} onHide={() => {if (!visible) return; setVisible(false); }}>
                <InviteDialog permission={permission} role={formik?.values?.role}/>
            </Dialog>
        </div>

    )
}


export default NewInvite