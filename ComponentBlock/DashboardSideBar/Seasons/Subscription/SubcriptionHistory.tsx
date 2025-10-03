import {useQuery} from "@apollo/client";
import { GET_SUBSCRIPTION_HISTORY} from "../../../../components/GraphQl/Query";
import RoundSpinner from "../../../../components/Utility/RoundSpinner";
import ErrorPage from "../../../../components/Utility/ErrorPage";
import {Button} from "primereact/button";
import {DataTable} from "primereact/datatable";
import {Column} from "primereact/column";
import React from "react";
import {useRouter} from "next/router";
import TimeDisplay from "../../../../components/Utility/TimeFormatter";


const Avatar = () => {
    return (
        <img src={`/layout/images/next1.png`} width="25px" height={'25px'} alt="logo"/>
    )
}


const  SubscriptionHistory = ()=> {
    const router = useRouter();
    const {seasonId} = router.query
    const {data, loading, error}: any = useQuery(GET_SUBSCRIPTION_HISTORY, {
        // fetchPolicy: 'cache-and-network',
        fetchPolicy: 'network-only',
        variables:{seasonId:seasonId, page: 1, limit: 10}
        // variables:{seasonId:seasonId}
    });

    const DateUpdated = ({rowData}: any) => {
        const updatedAtDate = new Date(rowData?.logs?.updatedAt);
        const date = updatedAtDate.toLocaleDateString();
        const time = updatedAtDate.toLocaleTimeString();
        return (
            <div className="flex">
                <div className="text-sm">{date}</div>
                <div className="text-sm pl-2">{time}</div>
                {/*<div className="pl-3">{rowData?.templateName}</div>*/}
            </div>
        );
    };
    const DateAndTimeRow = ({rowData}: any) => {
        const updatedAtDate = new Date(rowData?.logs?.createdAt);
        const date = updatedAtDate.toLocaleDateString();
        const time = updatedAtDate.toLocaleTimeString();
        return (
            <div className="flex">
                <div className="text-sm">{date}</div>
                <div className="text-sm pl-2">{time}</div>
                {/*<div className="pl-3">{rowData?.templateName}</div>*/}
            </div>
        );
    };

    const PricingType = ({rowData}: any) => {
        return (
            <div className="flex">
                <div className="text-sm">{rowData?.logs?.type}</div>
            </div>
        );
    };
    const PricingAmount = ({ rowData }: any) => {
        const formatAmount = (amount: string) => {
            if (!amount) return '';
            const number = parseFloat(amount);
            return new Intl.NumberFormat().format(number);
        };
        return (
            <div className="flex">
                <div className="text-sm">{formatAmount(rowData?.logs?.amount?.$numberDecimal)}</div>
            </div>
        );
    };

    const PricingD_D_Unit = ({rowData}: any) => {
        return (
            <div className="">
                <div className="text-sm">
                    <span className="font-bold">Duration: </span>
                    {rowData?.logs?.duration} {rowData?.logs?.unit}s
                </div>
                <div className="text-sm mt-2">
                    <span className="font-bold">Discount: </span>
                    {rowData?.logs?.discount} </div>
            </div>
        );
    };


    return (
        <div>
            {loading ? ( <RoundSpinner /> ) : error ? ( <ErrorPage Error={error} /> ) : (
                <div>

                    <div className="surface-ground">
                        <div className="grid">
                            <div className="col-12 lg:col-4 p-3">
                                <div className="p-3 border-round shadow-2 flex align-items-center surface-card">
                                    <div style={{width: '30px', height: '30px', borderRadius: '10px'}}
                                         className="bg-teal-100 inline-flex align-items-center justify-content-center mr-3">
                                        <i className="pi pi-shield text-teal-600 text-2xl"></i>
                                    </div>
                                    <div>

                                <span
                                    className="text-900 text-xl font-medium mb-2">{data?.getPricingChangeLogs?.docs?.length || 0} </span>
                                        <p className="mt-1 mb-0 text-600 font-medium text-sm">Next Najia Pricing Log</p>
                                    </div>
                                    <div className="ml-auto">
                                        <Button icon="pi pi-ellipsis-v"
                                                className="p-button-text p-button-plain p-button-rounded"
                                        />
                                    </div>
                                </div>
                            </div>


                        </div>
                        <div className="card mb-4">
                            <h4>Listing the Next Naija Pricing Log</h4>
                            <p>
                                Create and list the upcoming seasons Subcription Pricing for Next Naija Couple.
                                This will help maintain engagement for each season Pricing.
                            </p>
                        </div>

                    </div>
                    <DataTable className="text-sm" value={data?.getPricingChangeLogs?.docs}
                               tableStyle={{minWidth: '50rem'}}
                               rows={6} paginator responsiveLayout="scroll">
                        <Column field="code" header="Icon" body={<Avatar/>} style={{width: "10%"}}/>
                        <Column field="type" header="Type"   body={(rowData) => <PricingType rowData={rowData}/>}/>

                        <Column field="Date" header="Created Date" body={(rowData) =>  <TimeDisplay createdAt={rowData?.logs?.createdAt} />}/>

                        <Column field="discount" header="Pricing Details" body={(rowData) => <PricingD_D_Unit rowData={rowData}/>}/>
                        <Column field="amount" header="Amount" body={(rowData) => <PricingAmount rowData={rowData}/>}/>


                        <Column field="Date" header="Date Updated" body={(rowData) => <TimeDisplay createdAt={rowData?.logs?.updatedAt} />}/>



                    </DataTable>

                </div>
            )}

        </div>
    )
}

export default  SubscriptionHistory