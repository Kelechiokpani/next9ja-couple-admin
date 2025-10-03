import React, {useEffect, useRef, useState} from 'react';
import {useLazyQuery, useMutation} from '@apollo/client';
import {PICTURE_FILE_UPLOAD_MUTATION} from "../../../../../../components/GraphQl/Mutation";
import {GET_SINGLE_HOUSE_MATE} from "../../../../../../components/GraphQl/Query";
import {Image} from "primereact/image";
import {Button} from "primereact/button";
import {NEXT_PUBLIC_API_URI} from "../../../../../../components/helpers/env";
import {REQUEST_FILE_UPLOAD_MUTATION} from "./UploadHouseMatePhotoV2";
import useUploader from "../../../../../../components/Utility/useUploader";
import {getFileExtension} from "../../../../../../components/Utility/FileType";
import {ProgressBar} from "primereact/progressbar";
import {Toast} from "primereact/toast";
import {useRouter} from "next/router";





const UploadBox = ({index, onRemove, file, selectedType, seasonId, mateId, onUploadComplete }) => {
    const toast = useRef<Toast | any>(null);
    const router = useRouter();
    const mimeType = file.type;
    const fileExtension = getFileExtension(mimeType);


    const [UpdateHousemate, {loading}] = useMutation(PICTURE_FILE_UPLOAD_MUTATION, {
        awaitRefetchQueries: true, refetchQueries:[GET_SINGLE_HOUSE_MATE], variables: {housemateId: mateId},
        onCompleted: (data) => {
            toast.current.show({
                severity: 'info',
                summary: 'success',
                detail:  "file upload complete",
                life: 10000
            });
            console.log(data, "file upload complete")
            onUploadComplete();

        }
    });

    const [RequestFileUpload, { data, loading:Request }] = useLazyQuery(REQUEST_FILE_UPLOAD_MUTATION,{
        fetchPolicy: 'cache-and-network',
        onCompleted: async (data) => {
            handleSubmission(data?.requestFileUpload)
        },
        onError: (error) => {
            toast.current.show({
                severity: 'info',
                summary: 'Error',
                detail: error?.message,
                life: 10000
            });
        },
    })

    const {upload, uploadPercentage, handleReset, error, loading:uploading} = useUploader({
        onCompleted: (data) => {
            onUploadComplete();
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
        }

    });

    const handleSubmission = (key: string) => {
        const url = `${NEXT_PUBLIC_API_URI}/api/v1/upload/${key}`;
        upload({ fields: { key }, url:url }, file).then(()=> {
            UpdateHousemate({
                variables: {
                    data: {
                        pictures: [{
                            key: `${key}.${fileExtension}`,
                            type: selectedType,
                        }],
                        seasonId: seasonId,
                        housemateId: mateId,
                    }
                }
            }).catch(()=>{})
        })
    }


    const handledRequest =  async () => {
       try{
           await RequestFileUpload({
               variables: {
                   userId: mateId,
                   fileType: fileExtension,
                   uploadFor: "housemate_pix"
               }
           });
        }catch (error){
           console.log(error)
       }
    };


    const { name, lastModified, size } = file;
    const lastModifiedDate = new Date(lastModified).toLocaleDateString();
    const fileSize =
        size < 1024 * 1024
            ? (size / 1024).toFixed(2) + ' KB'
            : (size / (1024 * 1024)).toFixed(2) + ' MB';
    const fileUrl = URL.createObjectURL(file);


    const handleRemoveClick = () => {
        onRemove(index);
    };


    return (
        <div className="surface-card ">
            <Toast ref={toast}/>
            <div className="grid surface-card pr-4  ">
                <div key={index} className="col-12 md:col-12 lg:col-12 mb-0 mt-3 border-round border-300 border-1  ">
                    <div className="p-2 ">

                        <div className="grid">
                            <div className="col-12 md:col-6 lg:col-6">
                                <Image src={fileUrl} alt={name} width="380" height="130" preview/>
                            </div>

                            <div className="col-12 md:col-6 lg:col-6 block column">
                                <div className="flex justify-content-between align-items-center mt-4">
                                    <Button type="button"
                                            onClick={handledRequest}
                                            label={uploading || Request || loading ? 'Please wait' : 'Upload Photo'}
                                            className="text-xs p-2 border-none"
                                            icon={uploading || Request || loading ? 'pi pi-spin pi-spinner' : 'pi pi-cloud-upload'}
                                            disabled={Request || uploading || loading}
                                    />

                                    <Button
                                        className="bg-transparent text-orange-600 text-sm w-2rem h-2rem border-circle cursor-pointer"
                                        icon="pi pi-times"
                                        aria-controls="popup_menu_right" aria-haspopup
                                        onClick={handleRemoveClick}
                                    />

                                    {/*<span className="text-600 font-bold text-sm">{lastModifiedDate}</span>*/}

                                </div>

                                <div className="flex flex-column mt-2">
                                    <div className="text-600 font-bold text-sm mt-2">
                                        <span className="text-600 font-bold text-sm  border-round bg-orange-200 p-2 mr-2">{name}</span>
                                        <p className="text-600 font-bold text-sm  border-round  p-2 mr-2">{fileSize}</p>
                                        {/*{fileSize}*/}
                                    </div>

                                    {uploadPercentage !== 0 &&
                                            <ProgressBar value={uploadPercentage}></ProgressBar>}

                                </div>


                            </div>

                        </div>


                    </div>
                    {/*{loading ? 'Uploading...' : `File: ${key}`}*/}
                </div>

            </div>


        </div>

    );
};

export default UploadBox;
