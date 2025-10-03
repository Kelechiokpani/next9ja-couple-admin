import React, {useEffect, useRef, useState} from "react";
import {Button} from "primereact/button";
import {useRouter} from "next/router";
import {useQuery} from "@apollo/client";
import {
    GET_SEASON_HOUSEMATES,
    GET_SINGLE_SEASONS
} from "../../../../components/GraphQl/Query";
import {Toast} from "primereact/toast";
import Template from "../../../../components/Dialog/CustomDialog";
import EnableSeasons from "../EnableSeason";




export const Avatar = () => {
    return (
        <img src={`/layout/images/next1.png`} width="25px" height={'25px'} alt="logo"/>
    )
}

export const sortOptions = [
    { name: 'In-House', value: 'in_housemate' },
    { name: 'Evicted', value: 'evicted' },
    { name: 'Up-For-Eviction', value: 'up_for_eviction' },
    { name: 'Winner', value: 'winner' }
];




const SeasonHouseMates = () => {
    const [visible, setVisible] = useState<boolean>(false);
    const router = useRouter();
    const toast = useRef(null);
    const [sortKey, setSortKey] = useState('in_housemate');
    const {seasonId} = router.query
    const title = "Activate Season"




    const {data, loading, error}: any = useQuery(GET_SINGLE_SEASONS, {
        // fetchPolicy: 'cache-and-network',
        fetchPolicy: 'network-only',
        variables: {seasonId: seasonId, limit: 20}
    })

    
    const Configure = ({mateId}: any) => {

        return (
            <div>
                <Button
                    className="bg-transparent text-orange-600 text-sm gap-1 px-1   border-none cursor-pointer"
                    icon="pi pi-cog"
                    aria-controls="popup_menu_right" aria-haspopup
                    onClick={() => {
                        router.push(`/dashboard/season/${seasonId}/housemates/${mateId}/details`);
                    }}
                >view house mate</Button>
            </div>

        )
    }


    const DateAndTimeRow = ({rowData}: any) => {
        const updatedAtDate = new Date(rowData?.createdAt);
        const date = updatedAtDate.toLocaleDateString();
        const time = updatedAtDate.toLocaleTimeString();
        return (
            <div className="flex">
                <div className="text-sm">{date}</div>
                <div className="pl-3 text-sm">{time}</div>
                {/*<div className="pl-3">{rowData?.templateName}</div>*/}
            </div>
        );
    };


    const Back = ()=>{
        router.push(`/dashboard/season`);
    }

    const handleSet = () => {
        setVisible(true)
    }


    return (
        <div>

                <div>
                    <Toast ref={toast}/>
                    <p className="font-bold cursor-pointer" onClick={Back}>
                        <i
                            className="pi pi-arrow-circle-left font-bold "
                            style={{fontSize: '1rem'}}></i>
                        <span className="font-bold ml-1 capitalize">Back</span>
                    </p>
                    <div className="card mb-2" style={{borderTop:"3px solid #633889", borderRadius:"10px"}}>
                        <h4>{data?.getSeasonById?.title}</h4>
                        <p className="font-bold"> TagLine: <span
                            className="text-purple-800 font-bold ">({data?.getSeasonById?.subTitle})</span>
                        </p>
                        <p className="mt-3">
                            {data?.getSeasonById?.description}
                        </p>
                        <div className="mt-5 flex justify-content-between">
                            <div>
                                <Button icon="pi pi-android" className="text-xs bg-white text-900" label="Games"
                                        onClick={() => {
                                            router.push(`/dashboard/season/${seasonId}/games`);
                                        }}/>
                                <Button icon="pi pi-youtube" className="text-xs ml-2 bg-white text-900" label="Videos"
                                        onClick={() => {
                                            router.push(`/dashboard/season/${seasonId}/videos`);
                                        }}/>
                                <Button icon="pi pi-credit-card" className="text-xs ml-2 bg-white text-900"
                                        label="Subscription"
                                        onClick={() => {
                                            router.push(`/dashboard/season/${seasonId}/subscription`);
                                        }}/>
                            </div>

                            <div>
                                {data?.getSeasonById?.isActive === false ? (
                                    <Button icon="pi pi-pencil" className="text-xs ml-2 bg-white text-green-600"
                                            onClick={handleSet} label="Activate Season"
                                    />) : (<Button icon="pi pi-pencil" className="text-xs ml-2 bg-white text-red-600"
                                                   onClick={handleSet} label=" De-Activate Season"
                                />)}

                            </div>

                        </div>
                    </div>

                    <Template visible={visible} setVisible={setVisible} title={title}>
                        <EnableSeasons setVisible={setVisible} seasonId={seasonId} status={data?.getSeasonById?.isActive}/>
                    </Template>
                </div>

        </div>
    )
}

export default SeasonHouseMates