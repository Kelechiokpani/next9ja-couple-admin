import React, {useEffect, useRef, useState} from "react";
import { GiAbstract019 } from "react-icons/gi";
import { Player, ControlBar } from 'video-react';
import 'video-react/dist/video-react.css';



const UploadVideoPreview = ({ data }) => {
    const [srcUrl, setSrcUrl] = useState(null);
    useEffect(() => {
        if (data.file) {
            const url = URL?.createObjectURL(data.file);
            setSrcUrl(url);
            return () => {
                URL.revokeObjectURL(url);
            };
        }else{
            setSrcUrl(null);
        }
    }, [data.file]);


    if (!srcUrl) {
        return <div> </div>;
    }


    return (
        <div>
            <div>
                    <Player autoPlay={false}
                            src={srcUrl}>
                          <ControlBar  autoHide={false} className="my-class" />
                     </Player>
            </div>
            <div className="mb-2 flex m-3">
                <p className=" text-900 text-1xl font-bold mr-2 mb-1 md:mb-2">Video Title:</p>
                <p className=" text-900 font-normal mr-2 mb-1 md:mb-2 capitalize">
                    {data.title}</p>
            </div>

            <div className="mb-2 flex m-3">
                <p className=" text-900 text-1xl font-bold mr-2 mb-1 md:mb-2">Video Type:</p>
                <p className=" text-green-700 text-1xl font-normal mr-2  md:mb-2 capitalize">
                    <GiAbstract019 className="text-1xl mr-2" />
                    {data?.type}</p>
            </div>

            <div className="mb-3 m-3">
                <p className=" text-900 text-1xl font-bold mr-2 mb-1 md:mb-2">Video Description:</p>
                <p className=" text-900 font-normal mr-2 mb-1 md:mb-2 capitalize">
                    {data.description}</p>
            </div>
        </div>
    )
}

export default UploadVideoPreview;
