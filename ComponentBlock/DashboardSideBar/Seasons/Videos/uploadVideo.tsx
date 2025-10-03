import {Button} from "primereact/button";
import React, {useEffect, useRef, useState} from "react";
import {Toast} from "primereact/toast";
import {FormikErrors, useFormik} from "formik";
import {useRouter} from "next/router";
import {NEXT_PUBLIC_API_URI} from "../../../../components/helpers/env";
import {InputText} from "primereact/inputtext";
import {InputTextarea} from "primereact/inputtextarea";
import {Dropdown} from "primereact/dropdown";
import styled from "styled-components";
import {ProgressBar} from "primereact/progressbar";
import useUploader from "../../../../components/Utility/useUploader";
import UploadVideoPreview from "./UploadVideoPreview";
import {Wrapper} from "../Games/Games";
import * as Yup from 'yup';

const sortOptions = [
    {name: 'Premium', value: 'premium'},
    {name: 'Free', value: 'freemium'},
];


const validationSchema = Yup.object().shape({
    file: Yup.mixed().required('Video file is required'),
    title: Yup.string().required('Title is required'),
    description: Yup.string().required('Description is required'),
    type: Yup.string().required('Video type is required'),
});


const UploadVideo = ({ setVisibleRight}: any) => {
    const router = useRouter();
    const toast = useRef<Toast | null>(null);
    const {seasonId} = router.query

    const {upload, uploadPercentage, loading, handleReset, error} = useUploader({
        onCompleted: (data) => {
            toast.current.show({
                severity: 'success',
                summary: 'Success',
                detail: 'Video uploaded successfully',
                life: 3000,
            });
        },
        onError: (error:any) => {
            if(error?.data?.error === "Forbidden" && error?.data?.message === "Token has expired") {
                toast.current?.show({
                    severity: "error", summary: "Error",
                    detail: "user session expired, kindly login",
                    life: 10000,
                });
                return router.push("/login")
            }
             else{
                toast.current?.show({
                    severity: "error", summary: "Error",
                    detail: `${error?.data?.message}`,
                    life: 10000,
                });
            }
        }
    });

    const initialValues = {
        file: '',
        title: '',
        description: '',
        type: '',
        seasonId: seasonId
    } as any

    const onSubmit = async (values: any, {setSubmitting}: any) => {
        if (!values.file || !values.type || !values.description || !values.title) {
            toast.current.show({
                severity: 'error',
                summary: 'Validation Error',
                detail: "Please fill in all required fields",
                life: 3000,
            });
            return;
        }

        try {
            const { file, ...payload } = values;
            const url = `${NEXT_PUBLIC_API_URI}/api/v1/video/upload/media`;
            upload({ fields: { ...payload }, url }, file)
                .then(()=>{
                    formik.resetForm();
                    formik.setValues({
                        ...formik.values,
                        file:'', title: '',
                        description: '', type: ''
                    });
            });
         } catch (error) {
            console.error('Error calling upload API:', error);
         }
    };


    const formik = useFormik({
        initialValues,
        validationSchema,
        onSubmit
    });

    const renderError = (error: string | string[] | FormikErrors<any> | FormikErrors<any>[]) => {
        if (typeof error === 'string') {
            return <small className="p-error text-xs">{error}</small>;
        }
        return null;
    };


    return (
        <Wrapper>
                 <div>
            <Toast ref={toast}/>
            <div className=" p-4 shadow-2 border-round capitalize"
                 style={{
                     backgroundColor: "rgba(255,255,255,0.9)",
                     backdropFilter: "blur(5px)", boxShadow: "0 25px 50px -12px rgba(0,0,0,0.25)"
                 }}>

                {uploadPercentage !== 0 && <div className="m-2 mb-6">
                        <p>video progress</p>
                        <ProgressBar value={uploadPercentage}></ProgressBar>
                    </div>
                }

                <div className="grid formgrid p-fluid mt-6">
                    <div className="field mb-4 col-12 md:col-7">
                        <div className="grid formgrid p-fluid">
                            <div className="field mb-4 col-12 md:col-12">

                                <label htmlFor="avatar" className="font-medium">upload videos</label>
                                <div>
                                    <InputText
                                        type="file"
                                        id="file"
                                        name="file"
                                        accept="video/*"
                                        onChange={(event: any) => formik.setFieldValue('file', event.currentTarget.files[0])}
                                        className={`p-button-plain p-button-outlined ${formik.errors.file && formik.touched.file ? 'p-invalid' : ''}`}
                                    />
                                </div>
                                {formik.errors.file && formik.touched.file && renderError(formik.errors.file)}
                            </div>


                            <div className="field mb-4 col-12 md:col-6">
                                <label htmlFor="avatar" className="font-medium">video title</label>

                                <InputText
                                    id="title"
                                    name="title"
                                    value={formik.values.title}
                                    onChange={formik.handleChange}
                                    placeholder="Video Title"
                                    className={`text-900 ${formik.errors.title && formik.touched.title ? 'p-invalid' : ''}`}
                                    onBlur={formik.handleBlur}
                                />

                                {formik.errors.title && formik.touched.title && renderError(formik.errors.title)}

                            </div>


                            <div className="field mb-4 col-12 md:col-6">
                                <label htmlFor="avatar" className="font-medium">video type</label>
                                <Dropdown
                                    options={sortOptions}
                                    id="type"
                                    name="type"
                                    className={`p-0 ${formik.errors.type && formik.touched.type ? 'p-invalid' : ''}`}
                                    optionLabel="name"
                                    value={formik.values.type}
                                    onChange={(e) => {
                                        formik.setFieldValue('type', e.value);
                                    }}
                                    placeholder="video type"
                                />
                                {formik.errors.type && formik.touched.type && renderError(formik.errors.type)}
                            </div>


                            <div className="field mb-4 col-12 md:col-12">
                                <label htmlFor="avatar" className="font-medium">video description</label>
                                <InputTextarea
                                    id="description"
                                    name="description"
                                    value={formik.values.description}
                                    onChange={formik.handleChange}
                                    placeholder="Video Description"
                                    className={`text-900 ${formik.errors.description && formik.touched.description ? 'p-invalid' : ''}`}
                                />
                                {formik.errors.description && formik.touched.description && renderError(formik.errors.description)}
                            </div>
                            <div className="col-12">

                                <Button type="button"
                                        onClick={() => formik.handleSubmit()}
                                        label={loading ? 'Please Wait' : 'Upload Videos'}
                                        icon={loading ? 'pi pi-spin pi-spinner' : 'pi pi-cloud-upload'}
                                        className="w-auto mt-3  border-none"
                                        disabled={loading}
                                />
                                {/*)}*/}
                            </div>
                        </div>
                    </div>
                    <div className="field mb-4 col-12 md:col-5">


                        <div className=" border-round ">
                            <div className="flex justify-content-between align-items-center m-3 ">
                                <span className="text-1xl text-900 font-bold">Video Preview</span>
                            </div>

                            <div className="field mb-4 col-12 md:col-12">
                                <div className=" border-round ">
                                    <UploadVideoPreview data={formik.values}/>

                                </div>


                    </div>
                </div>
            </div>
        </div>

</div>


</div>
        </Wrapper>
    )

}


const Overlay = styled.div`
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.3);
    z-index: 9999;
    backdrop-filter: blur(3px);
`;

export default UploadVideo