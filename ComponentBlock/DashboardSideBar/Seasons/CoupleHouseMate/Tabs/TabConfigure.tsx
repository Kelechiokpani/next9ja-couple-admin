import {useState} from "react";
import {TabContent, Tabs} from "./TabMenu";



const TabsConfiguration = ({mateId, seasonId}:any) => {
    const [activeTab, setActiveTab] = useState(0);

    return (
        <div>
            <nav

                className="capitalize mt-0  flex flex-column flex-wrap md:flex-row w-full md:justify-content-between md:align-items-center"
                style={{overflowX: 'auto'}}>
                <div  style={{display: 'flex', flexDirection: 'row', width: '100%'}}>
                    <Tabs activeTab={activeTab} setActiveTab={setActiveTab}/>
                </div>

            </nav>
            <div className="">
                <TabContent activeTab={activeTab} mateId={mateId} seasonId={seasonId}/>
            </div>
        </div>
    );
}


export default TabsConfiguration