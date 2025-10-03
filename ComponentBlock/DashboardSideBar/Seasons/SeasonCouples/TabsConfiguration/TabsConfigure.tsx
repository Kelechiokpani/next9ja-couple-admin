import {useState} from "react";
import {useRouter} from "next/router";
import {ScrollPanel} from "primereact/scrollpanel";
import {TabContent, Tabs} from "./TabMenus";




const TabsConfiguration = ({coupleId, seasonId}:any) => {
    const [activeTab, setActiveTab] = useState(0);
    const router = useRouter();

    // const {seasonId} = router.query

    const Back = ()=>{
        router.push(`/dashboard/season/${seasonId}/housemates`);
    }

    return (
        <div>
            <p className="font-bold cursor-pointer" onClick={Back}>
                <i
                    className="pi pi-arrow-circle-left font-bold "
                    style={{fontSize: '1rem'}}></i>
                <span className="font-bold ml-1 capitalize">Back</span>
            </p>

            <nav style={{overflowX: 'auto', borderTop:"3px solid #633889", borderRadius:"10px"}}
                className="capitalize bg-white border-round  lg:px-6  flex flex-column flex-wrap md:flex-row gap-3 w-full md:justify-content-between md:align-items-center"
            >
                <ScrollPanel style={{width: '100%', height: '100%'}}>
                    <div style={{display: 'flex', flexDirection: 'row', width: '100%'}}>
                        <Tabs activeTab={activeTab} setActiveTab={setActiveTab}/>
                    </div>
                </ScrollPanel>
            </nav>
            <div className="mt-4">
                <TabContent activeTab={activeTab} coupleId={coupleId} seasonId={seasonId}/>
            </div>
        </div>
    );
}



export default TabsConfiguration