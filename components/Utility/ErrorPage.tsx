import { useRouter } from 'next/router';
import React from 'react';
import ErrorImage from "../../public/demo/images/error/asset-error.svg"
import Image from "next/image";

const ErrorPage = ({Error}:any) => {
    const router = useRouter();

    return (
        <div className=" flex align-items-center justify-content-center   overflow-hidden ">
            <div className="flex flex-column align-items-center justify-content-center">
                <div style={{ borderRadius: '36px', padding: '0.3rem',  }}>
                    <div className="w-full surface-card py-5 px-5 sm:px-8 flex flex-column align-items-center"
                         style={{borderRadius: '3px'}}>
                        <div className=" mt-3 flex justify-content-center align-items-center bg-purple-800 border-circle"
                             style={{height: '3.2rem', width: '3.2rem'}}>
                            <i className="pi pi-fw pi-exclamation-circle text-2xl text-white"></i>
                        </div>
                        <p className="text-900 font-bold text-3xl mt-4 mb-2">Sorry, we could not find this page.</p>
                        <div className="text-purple-800 mb-2">{Error?.message}</div>
                        <Image src={ErrorImage} alt="Error" width={900} height={300} className=""/>

                    </div>
                </div>
            </div>
        </div>
    );
};


export default ErrorPage;
