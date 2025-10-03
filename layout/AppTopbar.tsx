import Link from 'next/link';
import {classNames} from 'primereact/utils';
import React, {forwardRef, useContext, useImperativeHandle, useRef} from 'react';
import {AppTopbarRef} from '../types/types';
import {LayoutContext} from './context/layoutcontext';
import {useRouter} from "next/router";

const AppTopbar = forwardRef<AppTopbarRef>((props, ref) => {
    const { layoutConfig, layoutState, onMenuToggle, showProfileSidebar } = useContext(LayoutContext);
    const menubuttonRef = useRef(null);
    const topbarmenuRef = useRef(null);
    const topbarmenubuttonRef = useRef(null);
    const router = useRouter();


    useImperativeHandle(ref, () => ({
        menubutton: menubuttonRef.current,
        topbarmenu: topbarmenuRef.current,
        topbarmenubutton: topbarmenubuttonRef.current
    }));


    const clearCookie = (Name: any,) => {
        document.cookie = `${Name}=; path=/;`;
    };

    const logout = async () => {
        clearCookie("dtw-token");
        localStorage.clear();
        await router.push("/login");
    };


    return (
        <div className="layout-topbar">
            <Link href="/" className="layout-topbar-logo">
                <img src={`/layout/images/brand.png`} width="35.22px" height={'20px'} alt="logo" />
                <span className="pt-2 text-900 font-bold">Next Najia Couple</span>
            </Link>

            <button ref={menubuttonRef} type="button" className="p-link layout-menu-button layout-topbar-button" onClick={onMenuToggle}>
                <i className="pi pi-bars" />
            </button>

            <button ref={topbarmenubuttonRef} type="button" className="p-link layout-topbar-menu-button layout-topbar-button" onClick={showProfileSidebar}>
                <i className="pi pi-ellipsis-v" />
            </button>

            <div ref={topbarmenuRef}
                 className={classNames('layout-topbar-menu', {'layout-topbar-menu-mobile-active': layoutState.profileSidebarVisible})}>
                <Link href="/dashboard/profile">
                    <button type="button" className="p-link layout-topbar-button mr-5 mt-2">
                        <i className="pi pi-cog text-sm font-bold"></i>
                        <span>Settings</span>
                    </button>
                </Link>

                <button type="button" className="p-link layout-topbar-button mr-5 mt-2" onClick={logout}>
                        <i className="pi pi-sign-out text-sm font-bold"></i>
                        <span>Logout</span>
                    </button>

            </div>
        </div>
    );
});

AppTopbar.displayName = 'AppTopbar';

export default AppTopbar;
