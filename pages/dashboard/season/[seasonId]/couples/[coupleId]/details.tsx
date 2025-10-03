import React from 'react';
import Layout from "../../../../../../layout/layout";
import {useRouter} from "next/router";
import TabsConfiguration
    from "../../../../../../ComponentBlock/DashboardSideBar/Seasons/SeasonCouples/TabsConfiguration/TabsConfigure";



const PageLayout = () => {
    const router = useRouter();
    const {coupleId, seasonId} = router?.query


    return (
        <Layout>
            <TabsConfiguration coupleId={coupleId} seasonId={seasonId}/>
        </Layout>
    );
};

export default PageLayout;
