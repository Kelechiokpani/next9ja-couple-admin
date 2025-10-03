import React, {Fragment, useRef, useState} from 'react';
import UploadBox from "./UploadBox";
import {InputText} from "primereact/inputtext";
import {Dropdown} from "primereact/dropdown";
import {Button} from "primereact/button";
import {Toast} from "primereact/toast";
import ImageCropping from "../PhotoCrop/ImageCropping";
import {gql, useMutation, useQuery} from "@apollo/client";
// import {NEXT_PUBLIC_API_URI} from "../../../../../../components/helpers/env";
// import { useLazyQuery } from '@apollo/client';
// import {useFormik} from "formik";
// import PhotoDisplay from "./PhotoDisplay";
import {getFileExtension} from "../../../../../../components/Utility/FileType";



export const REQUEST_FILE_UPLOAD_MUTATION = gql`
    query Query($fileType: fileEnum, $uploadFor: IUploadFor, $userId: ID!) {
        requestFileUpload(fileType: $fileType, uploadFor: $uploadFor, userId: $userId)
    }
`

const sortOptions = [
    { name: 'Landscape', value: 'landscape' },
    { name: 'Portrait', value: 'portrait' },
];


interface IUploadList {
    key: string
    type: string
    file: any
}



const UploadHouseMatePhotoV2 = ({mateId, seasonId}:any) => {
    const toast = useRef<Toast | any>(null);
    const [file, setFile] = useState<File | any>(null);

    const [selectedType, setSelectedType] = useState<string | null>(null);
    const [list, setUploadList] = useState<Array<IUploadList>>([])

    const [extension, setExtension] = useState("");
    const validExtensions = ['jpg', 'png', 'jpeg', 'gif'];

    // cropping State
    const [activateCrop, setActivateCrop] = useState(false);
    const [isImg, setIsImg] = useState<boolean>(true);


    const handleAddFile = (e) => {
        const file = e.target.files[0];
        // console.log(file,"law...")
        // const fileExtension = file.name.split('.').pop();
        const mimeType = file.type;
        const fileExtension = getFileExtension(mimeType);

        if (file) {
            if (!validExtensions.includes(fileExtension)) {
                toast.current.show({
                    severity: 'error',
                    summary: 'Invalid file type',
                    detail: 'Invalid file type. Allowed types are: ' + validExtensions.join(', '),
                    life: 10000
                });
                console.error('Invalid file type. Allowed types are: ' + validExtensions.join(', '));
                return;
            }else{
                console.log(file.name,"file.name before file request")
                setExtension(fileExtension)
                setFile(file);
                setIsImg(true);
                setActivateCrop(true);
            }
        }
    }

    const handleRemoveFile = (index: number) => {
        setUploadList(prevFiles => prevFiles.filter((_, i) => i !== index));
    };

    const handleUploadComplete = () => {
        setFile([]);
        setSelectedType(null)
        setUploadList([]);
    };



    const returnCroppedImg = async (blob: Blob, width: number, height: number, selectedType:string) => {
        setActivateCrop(false);
        setIsImg(false)
        const croppedUrl = URL.createObjectURL(blob);
        const pictureFile = croppedUrl.split("/").pop();
        const uniqueFilename = `${pictureFile}.${extension}`;
        const croppedFile:any = new File([blob], uniqueFilename, {
            type: blob?.type
        });
        setUploadList((prevFiles:any) => [
            ...prevFiles,
            { key: pictureFile || '', file: croppedFile, type: selectedType || '' },
        ]);
    };

    const uploadList = list?.map((data, index) => <Fragment key={index}><UploadBox index={data.file} file={data?.file} selectedType={data?.type}   onRemove={() => handleRemoveFile(index)}  onUploadComplete={handleUploadComplete}  seasonId={seasonId} mateId={mateId} /></Fragment>)


    return (
        <div className="card surface-card capitalize">
            <Toast ref={toast}/>
            <div>
                <div className="font-medium text-2xl text-900 mb-3">Upload Housemate Photo</div>
                <div className="text-900 mb-5"> Next Najia Housemate</div>
            </div>

            <div className="grid formgrid p-fluid mt-6">
                <div className="field mb-4 col-12 md:col-3">
                    <label htmlFor="avatar" className="font-medium">Picture type</label>
                    <Dropdown
                        options={sortOptions}
                        id="type"
                        name="type"
                        className='p-1'
                        optionLabel="name"
                        placeholder="picture type"
                        value={selectedType}
                        onChange={(e) => {
                            // formik.setFieldValue('type', e.value);
                            setSelectedType(e.value);
                        }}

                    />
                </div>
                {selectedType && (<div className="field col-12 md:col-4">
                    <label htmlFor="file" className="font-normal ml-3">Add Image</label>
                    <InputText id="file" type="file" accept="image/*" onChange={handleAddFile}/>
                </div>)}


            </div>

            {isImg && (
                <ImageCropping
                    imageFile={file}
                    setFile={setFile}
                    setIsImg={setIsImg}
                    selectedType={selectedType}
                    activateCrop={activateCrop}
                    setActivateCrop={setActivateCrop}
                    returnCroppedImg={returnCroppedImg}
                />
            )}

            {uploadList}

        </div>
    );
};

export default UploadHouseMatePhotoV2;