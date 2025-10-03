import CustomForm, {IFormInput, IFormValues} from "../../../components/custorm-form";
import React, {useRef, useState} from "react";
import {gql, useMutation} from "@apollo/client";
import * as yup from "yup";
import {FormikHelpers} from "formik";
import {Toast} from "primereact/toast";
import Template from "../../../components/Dialog/CustomDialog";
import EnumDropdown from "../../../components/custorm-form/CustomInput/EnumDropdown";
import {GET_APP_VERSION} from "./GetAppVersion";
import Input from "../../../components/custorm-form/inputs/input";



const CREATE_NEW_APP_VERSION = gql`
    mutation CreateOrUpdateAppVersion($data: IAppVersionInput) {
        createOrUpdateAppVersion(data: $data) {
            platform
            version
            minimumVersion
            forceUpdate
            updatedAt
            createdAt
        }
    }
`;



const ForceUpdate = [
    { name: "True", value: true},
    { name: "False", value: false },
];

const schema = yup.object({
    minimumVersion: yup.string().required("minimumVersion is required"),
    platform: yup.string().required("platform is required"),
    version: yup.string().required("version is required"),
    forceUpdate: yup.string().required("Update type is required"),
    // forceUpdate
});







const UpdateAppVersion = ({version, visible, setVisible, title, updateDetails}: any) => {
    const toast = useRef<any>(null);
    const [CreateOrUpdateAppVersion, {data, loading, error}] = useMutation(CREATE_NEW_APP_VERSION, {
        refetchQueries: [{query: GET_APP_VERSION}],
        onCompleted: async (data) => {
            setVisible(false);
            await toast.current.show({
                severity: 'success',
                summary: 'success',
                detail: `${updateDetails?.platform} version updated successfully`,
                life: 10000,
            });
        },
    });




    const inputList: Array<IFormInput> = [
        {
            name: "platform",
            as: Input,
            placeholder: "App Platform",
            label: 'App Platform',
            options: {className:""}
        },
        {
            name: "version",
            placeholder: "App version",
            label: 'App version',
            as: Input,
            // as: NumberInput,
            options:{inputid:"withoutgrouping", }
        },
        {
            name: "minimumVersion",
            placeholder: "App Minimum Version",
            label: 'App Minimum version',
            as: Input,
            // as: NumberInput,
            options:{inputid:"withoutgrouping",}
        },
        {
            name: "forceUpdate",
            as: EnumDropdown,
            placeholder: "App Update",
            label: 'App Update',
            options: ForceUpdate
        },

    ];


    const handleSubmit = async (payload: IFormValues, helpers: FormikHelpers<IFormValues>) => {
        try{
            const modifiedPayload = {
                ...payload,
                version: payload.version.toString(),
                minimumVersion: payload.minimumVersion.toString(),
            };
            await CreateOrUpdateAppVersion({variables: {data:{
                        version: payload.version.toString(),
                        minimumVersion: payload.minimumVersion.toString(),
                        platform: payload.platform,
                        forceUpdate: payload.forceUpdate
                    }}}
            )}catch(error){
            console.log(error)
        }
    };


    return (
        <div>
            <Toast ref={toast}/>
            <Template visible={visible} setVisible={setVisible} title={title}>
                <CustomForm
                    enableReinitialize
                    initialValues={{minimumVersion:updateDetails?.minimumVersion, platform:updateDetails?.platform, version:updateDetails?.version, forceUpdate:null}}
                    initialSchema={schema}
                    submitButtonText={"update"}
                    onSubmitFunction={handleSubmit}
                    loading={loading}
                    formInputs={inputList}
                />
            </Template>
        </div>
    )
}


export default UpdateAppVersion