import {classNames} from "primereact/utils";
import {useRouter} from "next/router";
import React from "react";
import Subscription from "../Subcriptions";
import SubscriptionHistory from "../SubcriptionHistory";




export const ServiceTab = ({icon, label, active, onClick}: any) => (
    <a
        className={classNames(
            'flex align-items-center text-sm cursor-pointer px-3 h-2rem  border-round transition-duration-150 transition-colors',
            { 'bg-purple-800 ml-4': active, 'border-1 border-purple-800 h-2rem ml-4': !active }
        )}
        onClick={onClick}>
        <span className={classNames('font-bold  md:block px-4', {'text-100': active, 'text-800': !active})}>
      {label}
    </span>
    </a>
);


export const Tabs = ({activeTab, setActiveTab}: any) => (
    <ul className="list-none flex flex-row justify-content-start mt-4 mb-0">

        <li><ServiceTab icon="reddit" label="Subscription" active={activeTab === 0}
                        onClick={() => setActiveTab(0)}/>
        </li>

        <li><ServiceTab icon="reddit" label="History" active={activeTab === 1}
                        onClick={() => setActiveTab(1)}/>
        </li>

    </ul>
);


export const TabContent = ({activeTab, mateId, seasonId}: any) => {
    const router = useRouter();

    switch (activeTab) {
        case 0:
            return <Subscription/>;
        case 1:
            return <SubscriptionHistory/>
        default:
            return null;
    }
};