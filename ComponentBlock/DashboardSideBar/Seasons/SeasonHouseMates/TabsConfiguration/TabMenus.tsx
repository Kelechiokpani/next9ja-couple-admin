import {classNames} from "primereact/utils";
import AboutHouseMate from "../Tabs/AboutHouseMate";
import {useRouter} from "next/router";
import UpdateHouseMate from "../Tabs/UpdateHouseMate";
import HouseMatePhotos from "../Tabs/HouseMatePhotos";
import React from "react";
import UploadHouseMatePhotoV2 from "../Tabs/HouseMateUploadControl/UploadHouseMatePhotoV2";



export const ServiceTab = ({icon, label, active, onClick}: any) => (
    <a className={classNames('flex align-items-center cursor-pointer px-3 py-2  border-round hover:orange-100 transition-duration-150 transition-colors', {'bg-purple-800': active})}
       onClick={onClick}>
        <span className={classNames('font-medium  md:block px-4', {'text-100': active, 'text-700': !active})}>
      {label}
    </span>
    </a>
);


export const Tabs = ({activeTab, setActiveTab}: any) => (
    <ul className="list-none  flex flex-row justify-content-between lg:justify-content-start mb-0">
        <li ><ServiceTab icon="reddit" label="about" active={activeTab === 0}
                        onClick={() => setActiveTab(0)}/>
        </li>

        <li><ServiceTab icon="user" label="update" active={activeTab === 1}
                        onClick={() => setActiveTab(1)}/></li>

        <li><ServiceTab className="upload" label="upload" active={activeTab === 2}
                        onClick={() => setActiveTab(2)}/></li>


        <li><ServiceTab className="photo" label="photos" active={activeTab === 3} onClick={() => setActiveTab(3)}/></li>


    </ul>
);


export const TabContent = ({activeTab}: any) => {
    const router = useRouter();
    const {mateId, seasonId} = router.query
    switch (activeTab) {
        case 0:
            return <AboutHouseMate mateId={mateId} seasonId={seasonId} />;
        case 1:
            return <UpdateHouseMate mateId={mateId} seasonId={seasonId}/>;
        case 2:
            return   <UploadHouseMatePhotoV2  mateId={mateId} seasonId={seasonId}/>
        case 3:
            return  <HouseMatePhotos mateId={mateId} seasonId={seasonId} />
        default:
            return null;
    }
};