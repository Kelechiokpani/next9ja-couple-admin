import React from 'react';
import Layout from "../../../../../layout/layout";
import SeasonHouseMates
    from "../../../../../ComponentBlock/DashboardSideBar/Seasons/SeasonHouseMates/SeasonHouseMates";
import TabsConfiguration
    from "../../../../../ComponentBlock/DashboardSideBar/Seasons/CoupleHouseMate/Tabs/TabConfigure";


const PageLayout = () => {

    return (
        <Layout>
             <SeasonHouseMates/>
             <TabsConfiguration/>
        </Layout>
    );
};

export default PageLayout;
