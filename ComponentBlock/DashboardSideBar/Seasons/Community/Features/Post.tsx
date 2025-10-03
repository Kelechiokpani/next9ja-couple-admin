"use client"
import React, {useState} from 'react';
import { Player, ControlBar } from "video-react";
import styled from 'styled-components';
import { ImagePreview } from "./CreatePost";
import {Button} from "primereact/button";
import {Card} from "primereact/card";
import {Dialog} from "primereact/dialog";
import TimeDisplay from "../../../../../components/Utility/TimeFormatter";

export const PostContainer = styled.div`
  margin-bottom: 2rem;
  padding: 3rem;
  background-color: #fff;
  border-radius: 8px;
  box-shadow: 0 5px 5px rgba(0, 0, 0, 0.15);
`;


const Post = ({ post }) => {
    const [visible, setVisible] = useState(false);
    const [selectedFile, setSelectedFile] = useState(null);

    const handleCardClick = (file) => {
        setSelectedFile(file);
        setVisible(true);
    };

    const header = (
        <div className="grid formgrid p-fluid m-2">
            {post?.files?.map((file, index) => {
                if (file.type.startsWith('image/')) {
                    return (
                        <div className="field col-12 md:col-4" key={index} onClick={() => handleCardClick(file)}>
                            <ImagePreview src={URL.createObjectURL(file)} alt={`Image ${index}`}/>
                        </div>
                    );
                } else if (file.type.startsWith('video/')) {
                    return (
                        <div className="field col-12 md:col-4" key={index} onClick={() => handleCardClick(file)}>
                            <div style={{width: '100%', borderRadius: '8px', overflow: 'hidden'}}>
                                <Player autoPlay={false} src={URL.createObjectURL(file)} controls>
                                    <ControlBar autoHide={false} className="my-class"/>
                                </Player>
                            </div>
                        </div>
                    );
                } else {
                    return <p key={index}>Unsupported file type: {file.name}</p>;
                }
            })}
        </div>
    );
    const footer = (
        <>
            <p className="font-bold text-sm">Posted on {post.timestamp}</p>
        </>
    );

    return (
        <>
            <Card header={header} footer={footer} style={{borderTop: "3px solid #633889", borderRadius: "10px", overflow: "hidden"}}
                  className="md:w-25rem cursor-pointer">
                <p className="m-0">
                    {post.content}
                </p>
            </Card>


            <Dialog style={{width: '70%', height:"auto", borderTop: "3px solid #633889", borderRadius: "10px", overflow: "hidden"}}
                header="Preview"
                visible={visible}
                onHide={() => setVisible(false)}
                modal
            >

                {selectedFile && (
                    selectedFile.type.startsWith('image/') ? (
                        <ImagePreview className="mt-3" style={{ width: "100%", height: "auto" }} src={URL.createObjectURL(selectedFile)} alt="Selected Image" />
                    ) : (
                        <div className="mt-3" style={{ width: '100%', borderRadius: '8px', overflow: 'hidden' }}>
                            <Player autoPlay={false} src={URL.createObjectURL(selectedFile)} controls>
                                <ControlBar autoHide={false} className="my-class" />
                            </Player>
                        </div>
                    )
                )}




                {/*{selectedFile && selectedFile.type.startsWith('image/') && (*/}
                {/*    <ImagePreview style={{width:"50%", height:"auto"}} src={URL.createObjectURL(selectedFile)} alt="Selected Image" />*/}
                {/*)}*/}

                {/*{selectedFile && selectedFile.type.startsWith('video/') && (*/}
                {/*    <div style={{ width: '100%', borderRadius: '8px', overflow: 'hidden' }}>*/}
                {/*        <Player autoPlay={false} src={URL.createObjectURL(selectedFile)} controls>*/}
                {/*            <ControlBar autoHide={false} className="my-class" />*/}
                {/*        </Player>*/}
                {/*    </div>*/}
                {/*)}*/}
            </Dialog>
        </>

    );
};

export default Post;
