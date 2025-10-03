import {Button} from "primereact/button";
import React, {useRef, useState} from "react";
import {Toast} from "primereact/toast";
import {useQuery} from "@apollo/client";
import {GET_SERVICE_PRICING} from "../../../../components/GraphQl/Query";
import NewSubscription from "./NewSubcriptions";
import UpdateSubscription from "./UpdateSubcriptions";
import {useRouter} from "next/router";
import {Paginator} from "primereact/paginator";
import {CardSkeleton} from "../../../../components/Dialog/SkeletonLoader";
import ErrorPage from "../../../../components/Utility/ErrorPage";


 const Subscription = ( ) => {
    const toast = useRef<any>(null);
    const router = useRouter();

    const { seasonId} = router.query

    const [visible, setVisible] = useState<boolean>(false);
    const [visibles, setVisibles] = useState<boolean>(false);
    const title = "Season Pricing Subscription"
    const Title = "Update Season Pricing Subscription"
    const [updateDetails, setUpdateDetails] = useState(null);

     const [first, setFirst] = useState(0);
     const [rows, setRows] = useState(3);


     const {data, loading, error}: any = useQuery(GET_SERVICE_PRICING, {
        // fetchPolicy: 'cache-and-network',
         fetchPolicy: 'network-only',
         variables:{seasonId:seasonId}
    });


    const handleCreatePricing = () => {
        setVisible(true)
    }

    const handleUpdatePricing = (details:any) => {
        setUpdateDetails(details);
        setVisibles(true)
    }

   const Back = ()=>{
        router.push(`/dashboard/season/${seasonId}/housemates`);
    }


     const onPageChange = (event:any) => {
         setFirst(event.first);
         setRows(event.rows);
     };

     const totalRecords = data?.getPricingBySeason?.length || 0;

     return (

         <div>
             {loading ? (
                 <CardSkeleton />
             ) : error ? (
                 <ErrorPage Error={error} />
             ) : (
                 <div>
                     <Toast ref={toast}/>
                         <div className="surface-overlay mt-4 px-4 lg:px-6 py-4 px-4 lg:px-6 border-top-1 surface-border">
                             <div className="flex justify-content-between p-4">
                                 <div className="text-2xl font-bold "> Service
                                     Subscription
                                 </div>
                                 <Button label="Create New Pricing" icon="pi pi-plus-circle" iconPos="right"
                                         onClick={handleCreatePricing}
                                         className=" font-medium" style={{borderRadius: '6px'}}/>
                             </div>
                             <div className="flex flex-wrap mt-5 -mx-3">
                                 {data?.getPricingBySeason?.map((plan: any, index: any) => (
                                     <div className="w-full lg:w-4 p-3" key={plan._id}>
                                         <div className="shadow-2 p-3 h-full surface-card"
                                              style={{borderRadius: '6px'}}>
                                             <div className="text-1xl font-bold  mb-3">{plan.title}</div>
                                             <div
                                                 className="flex align-items-center mb-5 justify-content-between">
                                                 <div>
                                                     <p className="text-900 font-bold text-1xl">
                                                         {plan?.amount?.toLocaleString('en-US', {
                                                             style: 'currency',
                                                             currency: 'NGN'
                                                         })}
                                                     </p>
                                                     {/*<span className="text-900 font-bold text-3xl">${plan?.amount}</span>*/}
                                                 </div>

                                                 {plan.discount && (
                                                     <span
                                                         className="bg-orange-100 500 text-orange-500 font-semibold px-2 py-1 border-round ml-2">
                                    {plan.discount}%
                </span>
                                                 )}
                                             </div>
                                             <Button label={`update Pricing`} icon="pi pi-credit-card"
                                                     iconPos="right"
                                                     onClick={() => handleUpdatePricing({
                                                         _id: plan._id,
                                                         amount: plan.amount,
                                                         discount: plan.discount,
                                                         duration: plan.duration,
                                                         unit: plan.unit
                                                     })}

                                                     className="lg:w-full font-medium p-3"
                                                     style={{borderRadius: '6px'}}/>
                                             <p className="text-sm line-height-3 mb-0 mt-2 flex justify-content-between">
                                                 <strong>Duration: </strong>{plan.duration} </p>
                                             <p className="text-sm line-height-3 mb-0 flex justify-content-between">
                                                 <strong>Unit Duration: </strong>{plan.unit}</p>
                                             {/* <p className="text-sm line-height-3 mb-0 mt-5">{plan.description}.</p> */}
                                         </div>
                                     </div>
                                 ))}

                             </div>
                             <Paginator first={first} rows={rows} totalRecords={totalRecords}
                                        onPageChange={onPageChange}/>
                         </div>


                     <NewSubscription seasonId={seasonId} visible={visible} setVisible={setVisible}
                                      title={title}/>

                     <UpdateSubscription seasonId={seasonId} updateDetails={updateDetails} visible={visibles}
                                         setVisible={setVisibles} title={Title}/>


                 </div>
             )}

         </div>

     )
 }

export default Subscription

