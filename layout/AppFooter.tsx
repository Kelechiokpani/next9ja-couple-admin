/* eslint-disable @next/next/no-img-element */

import React, { useContext } from 'react';
import { LayoutContext } from './context/layoutcontext';

const AppFooter = () => {
    const { layoutConfig } = useContext(LayoutContext);

    return (
        <div className="layout-footer mt-8">
            <img src={`/layout/images/brand.png`} alt="Logo" height="50" className="mr-2" />
            by
            <span className="font-medium ml-2">Next Najia Couple</span>
        </div>
    );
};

export default AppFooter;
