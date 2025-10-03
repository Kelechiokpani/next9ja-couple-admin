import React, {useContext} from 'react';
import AppMenuitem from './AppMenuitem';
import {LayoutContext} from './context/layoutcontext';
import {MenuProvider} from './context/menucontext';
import {AppMenuItem} from '../types/types';

const AppMenu = () => {
    const { layoutConfig } = useContext(LayoutContext);

    const model: AppMenuItem[] = [
        {
            label: 'Overview',
            items: [{label: 'Analytics', icon: 'pi pi-home', to: '/dashboard'}]
        },
        {
            label: 'Seasons',
            items: [
                {label: 'Next Najia Seasons', icon: 'pi pi-microsoft', to: '/dashboard/season'},
            ],

        },
        // {
        //     label: 'Community',
        //     items: [{label: 'Socials', icon: 'pi pi-comments', to: '/dashboard/community'}]
        // },

        {
            label: 'Permission',
            items: [
                {label: 'Permissions', icon: 'pi pi-sitemap', to: '/dashboard/permission'},
                {label: 'New Permission', icon: 'pi pi-pen-to-square', to: '/dashboard/permission/new'},
            ],

        },
        {
            label: 'Team',
            items: [
                {label: 'Team Members', icon: 'pi pi-users', to: '/dashboard/team'},
                {label: 'Invited Members', icon: 'pi pi-user', to: '/dashboard/team/new'},
                {label: 'Send Invite', icon: 'pi pi-send', to: '/dashboard/team/send'},
            ],

        },
        {
            label: 'App Version',
            items: [
                {label: ' Version', icon: 'pi pi-cog', to: '/dashboard/appVersion'},
            ]
        },
        {
            label: 'Profile',
            items: [
                {label: ' Profile', icon: 'pi pi-cog', to: '/dashboard/profile'},
            ]
        },

    ];


    return (
        <MenuProvider>
            <ul className="layout-menu">
                {model.map((item, i) => {
                    return !item?.seperator ? <AppMenuitem item={item} root={true} index={i} key={item.label} /> : <li className="menu-separator"></li>;
                })}

            </ul>
        </MenuProvider>
    );
};

export default AppMenu;
