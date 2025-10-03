import React from 'react';
import Layout from "../../../../../../layout/layout";
import TabsConfiguration
    from "../../../../../../ComponentBlock/DashboardSideBar/Seasons/SeasonHouseMates/TabsConfiguration/TabsConfigure";
import {useRouter} from "next/router";


const PageLayout = () => {
    const router = useRouter();
    const {mateId, seasonId} = router?.query


    return (
        <Layout>
            <TabsConfiguration mateId={mateId} seasonId={seasonId}/>
        </Layout>
    );
};

export default PageLayout;
