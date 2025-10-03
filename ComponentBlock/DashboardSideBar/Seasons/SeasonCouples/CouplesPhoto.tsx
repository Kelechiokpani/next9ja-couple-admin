import {gql, useQuery} from "@apollo/client";
import {useRouter} from "next/router";
import React, {useRef, useState} from "react";
import {Galleria, GalleriaResponsiveOptions} from "primereact/galleria";
import RoundSpinner from "../../../../components/Utility/RoundSpinner";
import ErrorPage from "../../../../components/Utility/ErrorPage";
import {GET_COUPLES} from "./AboutCouple";




const formatData = (keys: string[], houseMate: string) => {
    return keys?.map((data:any) => {
        const image = `/api/iprev?url=${data?.key}`
        // const image = `${NEXT_PUBLIC_API_URI}/api/v1/upload?key=${data?.key}`
        return {
            itemImageSrc: image,
            thumbnailImageSrc: image,
            alt: houseMate,
            title: houseMate
        }
    })
}


const CouplesPhotos = ({mateId, coupleId}:any) => {
    const router = useRouter();

    const responsiveOptions: GalleriaResponsiveOptions[] = [
        {
            breakpoint: '991px',
            numVisible: 4
        },
        {
            breakpoint: '767px',
            numVisible: 3
        },
        {
            breakpoint: '575px',
            numVisible: 1
        }
    ];

    const {data, loading, error}: any = useQuery(GET_COUPLES, {
        // fetchPolicy: 'cache-and-network',
        fetchPolicy: 'network-only',
        variables: {coupleId: coupleId}
    })




    const itemTemplate = (item: { itemImageSrc: string, alt: string }) => {
        return(
            <div className="mb-3 capitalize">
                <img src={item.itemImageSrc} alt={item.alt}
                     style={{ width: '100%', borderRadius: "10px" }}
                    // style={{ maxWidth: '100%', height: '100%', borderRadius: "10px"}}
                />
            </div>
        )


    }


    const thumbnailTemplate = (item: { thumbnailImageSrc: string, alt: string }) => {
        return (
            <img src={item.thumbnailImageSrc} alt={item.alt}
                     style={{maxWidth: '100%', maxHeight: '100%', borderRadius: "10px", padding: "5px"}}
                />
        )
    }


    return (

        <div>
            {loading ? ( <RoundSpinner /> ) : error ? ( <ErrorPage Error={error} /> ) : (
                <div className="w-full card capitalize">
                    <div>
                        <div className="font-medium text-2xl text-900 mb-3">Couples Photo</div>
                        <div className="text-900 mb-5"> Next Najia Couples</div>
                    </div>

                    <div className="grid">
                        <div className="col-12 md:col-6">
                            <Galleria value={formatData(data?.getCoupleById?.housemate1Details?.pictures, "")}
                                      responsiveOptions={responsiveOptions} numVisible={4}
                                      item={itemTemplate} thumbnail={thumbnailTemplate}
                                      style={{ maxWidth: '400px' }}
                            />
                        </div>
                        <div className="col-12 md:col-6">
                            <Galleria value={formatData(data?.getCoupleById?.housemate2Details?.pictures, "")}
                                      responsiveOptions={responsiveOptions} numVisible={4}
                                      item={itemTemplate} thumbnail={thumbnailTemplate}
                                      style={{ maxWidth: '400px' }}
                            />
                        </div>
                    </div>


                </div>


            )}
        </div>

    )
}


export default CouplesPhotos