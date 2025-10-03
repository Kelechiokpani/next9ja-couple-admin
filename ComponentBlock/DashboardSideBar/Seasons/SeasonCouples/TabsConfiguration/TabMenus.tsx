import {classNames} from "primereact/utils";
import {useRouter} from "next/router";
import React from "react";
import AboutCouples from "../AboutCouples";
import AboutCouple from "../AboutCouple";
import CouplesPhotos from "../CouplesPhoto";




export const ServiceTab = ({icon, label, active, onClick}: any) => (
    <a className={classNames('flex align-items-center cursor-pointer px-3 py-2  border-round hover:orange-100 transition-duration-150 transition-colors', {'bg-purple-700': active})}
       onClick={onClick}>
        <span className={classNames('font-medium  md:block px-4', {'text-100': active, 'text-700': !active})}>
      {label}
    </span>
    </a>
);



export const Tabs = ({activeTab, setActiveTab}: any) => (
    <ul className="list-none  flex flex-row justify-content-between lg:justify-content-start mb-0">
        <li ><ServiceTab icon="reddit" label="couples 1" active={activeTab === 0} onClick={() => setActiveTab(0)}/></li>
        <li ><ServiceTab icon="reddit" label="couples 2" active={activeTab === 1} onClick={() => setActiveTab(1)}/></li>
        <li ><ServiceTab icon="reddit" label="couples photo" active={activeTab === 2} onClick={() => setActiveTab(2)}/></li>
    </ul>
);


export const TabContent = ({activeTab, coupleId, seasonId}: any) => {
    const router = useRouter();

    switch (activeTab) {
        case 0:
            return <AboutCouple coupleId={coupleId} seasonId={seasonId} />;
        case 1:
            return <AboutCouples coupleId={coupleId} seasonId={seasonId} />;
        case 2:
            return <CouplesPhotos coupleId={coupleId} seasonId={seasonId} />;

        default:
            return null;
    }
};