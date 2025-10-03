import {classNames} from "primereact/utils";
import {useRouter} from "next/router";
import React from "react";
import UploadVideo from "../uploadVideo";
import SeasonVideos from "../Videos";
import GenerateStreamingKey from "../StreamingKey/GenerateStreamingKey";



export const ServiceTab = ({icon, label, active, onClick}: any) => (
    <a className={classNames('flex align-items-center cursor-pointer px-3 py-2 mt-3 border-round hover:orange-100 transition-duration-150 transition-colors', {'bg-purple-800': active})}
       onClick={onClick}>
        <span className={classNames('font-medium  md:block px-4', {'text-100': active, 'text-700': !active})}>
      {label}
    </span>
    </a>
);


export const Tabs = ({activeTab, setActiveTab}: any) => (
    <ul className="list-none m-0 p-0 flex flex-row justify-content-between lg:justify-content-start lg:mb-0">

        <li><ServiceTab icon="reddit" label="videos" active={activeTab === 0}
                        onClick={() => setActiveTab(0)}/>
        </li>

        <li><ServiceTab icon="user" label="upload" active={activeTab === 1}
                        onClick={() => setActiveTab(1)}/></li>

       <li><ServiceTab icon="user" label="streaming" active={activeTab === 2}
                        onClick={() => setActiveTab(2)}/></li>

    </ul>
);


export const TabContent = ({activeTab}: any) => {
    const router = useRouter();
    // const {houseMateId, seasonId} = router.query
    const {seasonId} = router.query
    switch (activeTab) {
        case 0:
            return <SeasonVideos />;
        case 1:
            return <UploadVideo  />
        case 2:
            return <GenerateStreamingKey />
        default:
            return null;
    }
};