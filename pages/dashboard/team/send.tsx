
import React from 'react';
import Layout from "../../../layout/layout";
import InvitedMemberList from "../../../ComponentBlock/DashboardSideBar/TeamMember/InvitedMember";
import NewInvite from "../../../ComponentBlock/DashboardSideBar/TeamMember/SendInvite";


const Dashboard = () => {

    return (
        <Layout>
            <NewInvite/>
        </Layout>
    );
};

export default Dashboard;
