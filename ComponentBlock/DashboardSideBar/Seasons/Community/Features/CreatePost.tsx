"use client"
import React, {useRef, useState} from 'react';
import { InputTextarea } from 'primereact/inputtextarea';
import { Button } from 'primereact/button';
import styled from 'styled-components';
import {InputText} from "primereact/inputtext";
import {fileTypeExtension} from "../../../../../components/Utility/FileType";
import {Toast} from "primereact/toast";
import { Player, ControlBar } from 'video-react';
import 'video-react/dist/video-react.css';
import * as Yup from "yup";
import {NEXT_PUBLIC_API_URI} from "../../../../../components/helpers/env";
import {FormikErrors, useFormik} from "formik";
import useUploader from "../../../../../components/Utility/useUploader";
import {useRouter} from "next/router";
import Post, {PostContainer} from "./Post";



const Avatar = () => {
    return (
        <Avatars src={`/layout/images/next1.png`} width="30px" height={'30px'} alt="logo"/>
    )
}

const validExtensions = ['jpg', 'jpeg', 'png', 'gif', 'mp4', 'mov'];

const validationSchema = Yup.object().shape({
    file: Yup.mixed().required('Video file is required'),
    post: Yup.string().required('Description is required'),
});


const CreatePost = ({ addPost }) => {
    const router = useRouter();
    const toast = useRef<Toast | any>(null);
    const [postContent, setPostContent] = useState([]);
    const [selectedFiles, setSelectedFiles] = useState([]);
    const [totalSize, setTotalSize] = useState(0);
    const MAX_FILES = 6;
    const MAX_TOTAL_SIZE = 200 * 1024 * 1024


    const {upload, uploadPercentage,loading, handleReset, error} = useUploader({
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


    const handleAddFiles = (e) => {
        const files = Array.from(e.target.files);
        let newTotalSize = totalSize;
        let newFiles = [...selectedFiles];

        files.forEach((file:any) => {
            const fileExtension = fileTypeExtension(file.type);
            if (!validExtensions.includes(fileExtension)) {
                toast.current.show({
                    severity: 'error',
                    summary: 'Invalid file type',
                    detail: `Allowed file types are: ${validExtensions.join(', ')}`,
                    life: 5000
                });
                return;
            }
            if (newFiles.length >= MAX_FILES) {
                toast.current.show({
                    severity: 'error',
                    summary: 'File limit reached',
                    detail: `You can only upload up to ${MAX_FILES} files.`,
                    life: 5000
                });
                return;
            }

            if (newTotalSize + file.size > MAX_TOTAL_SIZE) {
                toast.current.show({
                    severity: 'error',
                    summary: 'File size limit exceeded',
                    detail: `Total file size must not exceed 200MB.`,
                    life: 5000
                });
                return;
            }
            newTotalSize += file.size;
            newFiles.push(file);
        });

        setSelectedFiles(newFiles);
        setTotalSize(newTotalSize);
    };

    const formik = useFormik({
        initialValues: {
            file: [],
            post: '',
        },
        validationSchema,
        onSubmit: (values, { setSubmitting }) => {
            const newPost = {
                id: Date.now(),
                content: values.post,
                files: selectedFiles,
                timestamp: new Date().toLocaleString(),
            };

            setPostContent([...postContent, newPost]);
            setSelectedFiles([]);
            formik.resetForm();
            setSubmitting(false);
            setTotalSize(0);
        },
    });



    return (
        <CreatePostContainer>
            <Toast ref={toast}/>
            <Avatar/>
            <div className="flex justify-content-end col-12 ">
                <div>
                    <label htmlFor="file" className="font-bold  text-sm">Image/Video</label>
                    <div className="mt-2">
                        <InputText
                            id="file"
                            type="file"
                            accept="image/*,video/*"
                            onChange={handleAddFiles}
                            multiple
                        />
                    </div>
                </div>
            </div>
            <div className="field col-12 md:col-12">
                <InputTextarea
                    value={formik.values.post}
                    onChange={formik.handleChange}
                    rows={5}
                    placeholder="What's on your mind?"
                    autoResize
                    id="post"
                    name="post"
                    className={formik.errors.post && formik.touched.post ? 'p-invalid w-full' : 'w-full'}
                />
                {formik.errors.post && formik.touched.post && (
                    <small className="p-error text-xs">{formik.errors.post}</small>
                )}
            </div>


            <div className="col-12 flex justify-content-end">
                <Button type="button"
                        onClick={() => formik.handleSubmit()}
                        label={loading ? 'Please Wait' : 'post ads'}
                        icon={loading ? 'pi pi-spin pi-spinner' : 'pi pi-cloud-upload'}
                        className="w-auto mt-5  border-none"
                        disabled={loading}
                />
            </div>

            <PostContainer className="w-full"
                           style={{borderTop: "3px solid #633889", borderRadius: "10px", overflow: "hidden"}}>
                <h4 className="font-bold"> Post Preview</h4>
                <div className="grid formgrid p-fluid mt-6">
                    {selectedFiles.length > 0 &&
                        selectedFiles.map((file, index) => {
                            const fileExtension = fileTypeExtension(file.type);

                            if (file.type.startsWith('image/')) {
                                return (
                                    <div className="field col-12 md:col-4" key={index}>
                                        <ImagePreview src={URL.createObjectURL(file)} alt="Image Preview"/>
                                    </div>
                                );
                            } else if (file.type.startsWith('video/')) {
                                return (
                                    <div className="field col-12 md:col-4" key={index}>
                                        <div style={{maxWidth: '100%', borderRadius: '8px', overflow: 'hidden'}}>
                                            <Player autoPlay={false} src={URL?.createObjectURL(file)} controls
                                                    style={{width: "50%"}}>
                                                <ControlBar autoHide={false} className="my-class"/>
                                            </Player>
                                        </div>
                                    </div>

                                );
                            }
                            return null;
                        })
                    }
                </div>
            </PostContainer>

            <div className="w-full">
                <h4>New Post</h4>
                <div className="grid formgrid p-fluid mt-6">
                    {postContent.length > 0 ? (
                        postContent.map((post) =>

                            <div className="field mb-4 col-12 md:col-6">
                                <Post key={post.id} post={post}/>
                            </div>
                        )
                    ) : (
                        <PostContainer className="w-full" style={{
                            borderTop: "3px solid #633889",
                            borderRadius: "10px",
                            overflow: "hidden"
                        }}>
                            <p>No posts yet!</p>
                        </PostContainer>
                    )}
                </div>
            </div>
        </CreatePostContainer>
    );
};


const CreatePostContainer = styled.div`
    background-color: #fff;
    border-radius: 8px;
    padding: 1rem;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.15);
    display: flex;
    flex-direction: column;
`;

const PostHeader = styled.div`
    display: flex;
    align-items: center;
    padding: 1rem;
`;

const Avatars = styled.img`
    width: 40px;
    height: 40px;
    border-radius: 50%;
    margin-right: 1rem;

`;


export const ImagePreview = styled.img`
    width: 100%;
    //max-height: 150px;
    border-radius: 8px;
`;


const VideoPreview = styled.video`
    //max-width: 100%;
    //max-height: 150px;
    border-radius: 8px;
`;


export default CreatePost;
