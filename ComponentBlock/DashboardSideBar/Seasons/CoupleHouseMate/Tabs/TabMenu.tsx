import {classNames} from "primereact/utils";
import {useRouter} from "next/router";
import React from "react";
import HouseMates from "../Features/HouseMates";
import CouplesList from "../Features/Couples";
import Overview from "../../Analytics/overview";




export const ServiceTab = ({icon, label, active, onClick}: any) => (
    <a
        className={classNames(
            'flex align-items-center text-sm cursor-pointer px-3 py-2 h-2rem   border-round transition-duration-150 transition-colors',
            { 'bg-purple-800 ': active, 'border-1 border-purple-800 py-2 h-2rem ml-2 mr-2': !active }
        )}
        onClick={onClick}>
        <span className={classNames('font-bold  md:block px-4 ', {'text-100': active, 'text-700': !active})}>
      {label}
    </span>
    </a>
);


export const Tabs = ({activeTab, setActiveTab}: any) => (
    <ul className="list-none flex flex-row justify-content-start ">

        <li><ServiceTab icon="reddit" label="overview" active={activeTab === 0}
                        onClick={() => setActiveTab(0)}/>
        </li>

        <li><ServiceTab icon="reddit" label="House Mate" active={activeTab === 1}
                        onClick={() => setActiveTab(1)}/>
        </li>

        <li><ServiceTab icon="user" label="Couples" active={activeTab === 2}
                        onClick={() => setActiveTab(2)}/></li>

    </ul>
);


export const TabContent = ({activeTab, mateId, seasonId}: any) => {
    const router = useRouter();

    switch (activeTab) {
        case 0:
            return <Overview/>;
        case 1:
            return <HouseMates/>
        case 2:
            return <CouplesList/>

        default:
            return null;
    }
};