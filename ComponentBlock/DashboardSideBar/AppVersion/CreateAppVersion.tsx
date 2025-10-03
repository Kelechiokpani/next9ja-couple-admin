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


// const Platform = [
//     { name: "Ios", value: "ios" },
//     { name: "Android", value: "android" },
// ];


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







const NewAppVersion = ({version, visible, setVisible, title}: any) => {
    const toast = useRef<any>(null);
    const [CreateOrUpdateAppVersion, {data, loading, error}] = useMutation(CREATE_NEW_APP_VERSION, {
        refetchQueries: [{query: GET_APP_VERSION}],
        onCompleted: async (data) => {
            console.log(data, "new")
            setVisible(false);
            await toast.current.show({
                severity: 'success',
                summary: 'success',
                detail: `new version created successfully`,
                life: 10000,
            });

        },

    });


    const Platform = (() => {
        const platforms = version.map(data => data.platform);
        const androidExists = platforms.includes('android');
        const iosExists = platforms.includes('ios');

        if (!androidExists && !iosExists) {
            return [{ name: "Android", value: "android" }, { name: "Ios", value: "ios" }];
        } else if (androidExists && iosExists) {
            return [];
        } else if (androidExists) {
            return [{ name: "Ios", value: "ios" }];
        } else if (iosExists) {
            return [{ name: "Android", value: "android" }];
        } else {
            return [];
        }

        // return androidExists && iosExists ? []
        //     : androidExists ? [{ name: "Ios", value: "ios" }]
        //     : iosExists ? [{ name: "Android", value: "android" }]
        //     : [];
    })();



    const inputList: Array<IFormInput> = [
        {
            name: "platform",
            as: EnumDropdown,
            placeholder: "App Platform",
            label: 'App Platform',
            options: Platform
        },
        {
            name: "version",
            placeholder: "App version",
            label: 'App version',
            as: Input,
            // as: NumberInput,
            options:{inputId:"withoutgrouping", useGrouping:true}
        },
        {
            name: "minimumVersion",
            placeholder: "App Minimum Version",
            label: 'App Minimum version',
            as: Input,
            // as: NumberInput,
            options:{inputId:"withoutgrouping", useGrouping:true}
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
                    initialValues={{minimumVersion: "", platform:"", version: "", forceUpdate:null}}
                    initialSchema={schema}
                    submitButtonText={"create"}
                    onSubmitFunction={handleSubmit}
                    loading={loading}
                    formInputs={inputList}
                />
            </Template>
        </div>
    )
}


export default NewAppVersion