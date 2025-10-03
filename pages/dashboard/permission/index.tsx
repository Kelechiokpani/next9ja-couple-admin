import React from 'react';
import Layout from "../../../layout/layout";
import TeamMembers from "../../../ComponentBlock/DashboardSideBar/TeamMember/Members";
import CreatedPermission from "../../../ComponentBlock/DashboardSideBar/Permission/CreatedPermission";


const Dashboard = () => {

    return (
        <Layout>

            <CreatedPermission/>
        </Layout>
    );
};

export default Dashboard;
