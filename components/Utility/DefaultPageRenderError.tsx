import { useRouter } from 'next/router';
import React from 'react';
import ErrorImage from "../../public/demo/images/error/asset-error.svg"
import Image from "next/image";
import {Button} from "primereact/button";

const SystemErrorPage = ({Error}:any) => {
    const router = useRouter();

    return (
        <div className="flex align-items-center justify-content-center overflow-hidden mt-8">
            <div className="flex flex-column align-items-center justify-content-center">
                <div style={{borderRadius: '36px', padding: '0.3rem'}}>
                    <div className="w-full surface-card py-5 px-5 sm:px-8 flex flex-column align-items-center"
                         style={{borderRadius: '3px'}}>
                        <div className="mt-3 flex justify-content-center align-items-center bg-purple-800 border-circle"
                             style={{height: '3.2rem', width: '3.2rem'}}>
                            <i className="pi pi-fw pi-exclamation-circle text-2xl text-white"></i>
                        </div>
                        <h1 className="text-900 font-bold text-3xl mt-4 mb-2">Error: Unable to Load Application</h1>
                        <p className="text-red-400 mb-2">We encountered an issue while trying to fetch the necessary
                            security token required to load this application.</p>
                        <p>This issue could be due to:</p>
                        <ul style={{textAlign: 'left', maxWidth: '600px', margin: '0 auto'}}>
                            <li>An intermittent network problem.</li>
                            <li>An issue with our server.</li>
                            <li>Your session has expired or you are not authenticated.</li>
                        </ul>
                        <p>Please try the following steps to resolve the issue:</p>
                        <ul style={{textAlign: 'left', maxWidth: '600px', margin: '0 auto'}}>
                            <li>Refresh the page.</li>
                            <li>Ensure you are connected to the internet.</li>
                            <li>If the problem persists, try logging out and then logging back in.</li>
                            <li>Contact our support team if you need further assistance.</li>
                        </ul>
                        <Button onClick={() => router.reload()} className="mt-4"
                                style={{padding: '10px 20px', cursor: 'pointer'}}>Refresh Page
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
};


export default SystemErrorPage;
