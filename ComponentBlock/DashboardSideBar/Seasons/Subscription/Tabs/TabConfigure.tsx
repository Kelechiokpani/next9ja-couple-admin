import {useState} from "react";
import {TabContent, Tabs} from "./TabMenu";
import {ScrollPanel} from "primereact/scrollpanel";
import {useRouter} from "next/router";



const TabsConfiguration = () => {
    const [activeTab, setActiveTab] = useState(0);
    const router = useRouter();

    const {seasonId} = router.query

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
            <nav
                className="capitalize bg-white border-round lg:px-6  flex flex-column flex-wrap md:flex-row gap-2 w-full md:justify-content-between md:align-items-center"
                style={{overflowX: 'auto', borderTop:"3px solid #633889", borderRadius:"10px"}}
            >
                <ScrollPanel style={{width: '100%', height: '100%'}}>
                    <div style={{display: 'flex', flexDirection: 'row', width: '100%'}}>
                        <Tabs activeTab={activeTab} setActiveTab={setActiveTab}/>
                    </div>
                </ScrollPanel>
            </nav>
            <div className="">
                <TabContent activeTab={activeTab} />
            </div>
        </div>
    );
}


export default TabsConfiguration