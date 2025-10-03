/* eslint-disable @next/next/no-img-element */

import { useRouter } from 'next/router';
import React from 'react';
import AppConfig from '../../../layout/AppConfig';
import { Button } from 'primereact/button';
import type { Page } from '../../../types/types';

const ErrorPage = ({Error}:any) => {
    const router = useRouter();

    return (
        <div className=" flex align-items-center justify-content-center   overflow-hidden ">
            <div className="flex flex-column align-items-center justify-content-center">
                    <div style={{ borderRadius: '56px', padding: '0.3rem', background: 'linear-gradient(180deg, rgba(128, 0, 128, 0.6) 10%, rgba(33, 150, 243, 0) 30%)' }}>
                    <div className="w-full surface-card py-4 px-5 sm:px-8 flex flex-column align-items-center" style={{ borderRadius: '53px' }}>
                        <div className="flex justify-content-center align-items-center bg-purple-800 border-circle" style={{ height: '3.2rem', width: '3.2rem' }}>
                            <i className="pi pi-fw pi-exclamation-circle text-2xl text-white"></i>
                        </div>
                        <h1 className="text-900 font-bold text-5xl mb-2">Error Occured</h1>
                        <div className="text-600 mb-5">{Error?.message}.</div>
                        <img src="/demo/images/error/asset-error.svg" alt="Error" className="mb-5" width="100%" />
                    </div>
                </div>
            </div>
        </div>
    );
};



export default ErrorPage;
