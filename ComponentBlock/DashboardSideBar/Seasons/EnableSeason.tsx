import {InputSwitch} from "primereact/inputswitch";
import React, {useRef, useState} from "react";
import {gql, useMutation} from "@apollo/client";
import {GET_SEASONS} from "../../../components/GraphQl/Query";
import {SelectButton} from "primereact/selectbutton";
import {Toast} from "primereact/toast";
import {Button} from "primereact/button";


const ENABLE_SEASON = gql`
    mutation DisableOrEnableSeason($seasonId: ID!, $isActive: Boolean!) {
        disableOrEnableSeason(seasonId: $seasonId, isActive: $isActive)
    }
`;


const EnableSeasons = ({seasonId, status, setVisible}:any)=>{
    const toast = useRef<any>(null);
    const [isActive, setIsActive] = useState(status);


    const [DisableOrEnableSeason, { loading, }] = useMutation(ENABLE_SEASON, {
        refetchQueries: [{query: GET_SEASONS}],
        onCompleted: async (data) => {
            setVisible(false);
            await toast.current.show({
                severity: 'success',
                summary: 'success',
                detail: `${data?.disableOrEnableSeason}`,
                life: 10000,
            });

        },
    });


    const toggleStatus = async () => {
        try{
            const newStatus = !isActive;
            setIsActive(newStatus);
           await DisableOrEnableSeason({
                variables: {
                    seasonId: seasonId,
                    isActive: newStatus,
                },
            })
        }catch (error){
            console.log(error)
        }

    };


    return (
        <div>
            <Toast ref={toast}/>
            <div className="capitalize  align-items-center">
                <p><span className="font-bold">Season Status: </span>
                    {isActive === true ? (
                    <label className=" pr-4 text-lg font-bold text-green-500">
                        Active
                    </label>
                ) : (
                    <label className="pr-4 font-bold">
                        In-active
                    </label>
                )}
                </p>
                {isActive === true ? (
                    <p className="m-0">
                        <span className="font-bold text-red-500">N/B: </span>
                        de-Activating this new season will mark this particular season as
                        In-Active.
                    </p>
                ) : (<p className="m-0">
                    <span className="font-bold text-red-500">N/B: </span>
                    Activating this new season will de-Activate all other season and mark this particular season as
                    Active.
                </p>)}


                <Button icon="pi pi-credit-card text-md"
                        className={`mt-2 text-md h-full p-2 bg-transparent  gap-1 px-1   border-none cursor-pointer ${
                            isActive ? "text-red-500 " : "text-green-500"
                        }`}
                        loading={loading}
                        onClick={toggleStatus}>
                    {isActive ? "Disable" : "Enable"} now
                </Button>
            </div>
        </div>
    )
}


export default EnableSeasons