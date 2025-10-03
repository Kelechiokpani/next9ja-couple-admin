import React, {useRef} from "react";
import {gql, useMutation} from "@apollo/client";
import {Toast} from "primereact/toast";
import {FormikHelpers} from "formik";
import * as yup from "yup";
import Input from "../../../../components/custorm-form/inputs/input";
import CustomForm, {IFormInput, IFormValues} from "../../../../components/custorm-form";
import EnumDropdown from "../../../../components/custorm-form/CustomInput/EnumDropdown";
import Template from "../../../../components/Dialog/CustomDialog";
import {GET_SERVICE_PRICING} from "../../../../components/GraphQl/Query";
import {useRouter} from "next/router";
import {enumValues} from "./NewSubcriptions";
import NumberInput from "../../../../components/custorm-form/inputs/numberINput";
import {removeUnchangedKeys} from "../../../../components/helpers";


const UPDATE_SERVICE_PRICING = gql`
    mutation UpdatePricing($data: IUpdatePricingInput!) {
        updatePricing(data: $data)
    }
`;



const schema = yup.object({
    amount: yup.string().required(),
    discount: yup.number().required(),
    duration: yup.number().required(),
    unit: yup.string().required(),
});


const inputList: Array<IFormInput> = [
    {
        name: "amount",
        placeholder: "Enter the amount",
        label: 'Enter the Amount',
        as: NumberInput,
        options:{inputId:"withoutgrouping", useGrouping:true}
    },
    {
        name: "discount",
        // as: Input,
        as: NumberInput,
        placeholder: "Enter the discount",
        label: 'Enter the Discount ( % percentage)',

    },
    {
        name: "duration",
        // as: Input,
        as: NumberInput,
        placeholder: "Enter the duration",
        label: 'Enter the Duration (in time units)'
    },
    {
        name: "unit",
        as: EnumDropdown,
        placeholder: "Select the time unit",
        label: 'Select the Time Unit',
        options: enumValues
        // options: enumValues.map(item => ({ name: item}).toString())
        // options: enumValues.map(item => (item.toString()))
    },


];



const UpdateSubscription = ({updateDetails, seasonId, visible, setVisible, title}:any)=>{
    const toast = useRef<any>(null);
    const router = useRouter();
    // const { seasonId} = router.query
    const [AddPricing, { loading}] = useMutation(UPDATE_SERVICE_PRICING, {
        refetchQueries: [{query: GET_SERVICE_PRICING, variables:{seasonId:seasonId}}],
        onCompleted: async (data) => {
            await toast.current.show({
                severity: 'success',
                summary: 'success',
                detail: `${data?.updatePricing}`,
                life: 110000,
            });
            setVisible(false);
        }
    });


    const handleSubmit = async (payload: IFormValues, helpers: FormikHelpers<IFormValues>) => {

        const original = {
            amount:updateDetails?.amount,
            discount:updateDetails ? updateDetails.discount * 100 : 0,
            duration:updateDetails?.duration, unit:updateDetails.unit,
        }

        const updated = {
            amount: Number(payload.amount),
            discount:Number(payload.discount as number / 100),
            duration: parseFloat(payload.duration as string),
            unit: payload.unit.toString(),
        }

        const payloadData = removeUnchangedKeys(original, updated)

        AddPricing({variables: {data: {
                    ...payloadData,
                    pricingId: updateDetails?._id
                }}})
            .then((data) => {
                console.log(data, "......then")
                // helpers.resetForm();
            }).catch((error) => {
            console.log(error)
        })
    };

    return(
        <div>
            <Toast ref={toast}/>
            <Template visible={visible} setVisible={setVisible} title={title}>
                <CustomForm
                    enableReinitialize
                    initialValues={{
                        amount:updateDetails?.amount,
                        discount:updateDetails ? updateDetails.discount * 100 : 0,
                        duration:updateDetails?.duration, unit:updateDetails?.unit, pricingId:updateDetails?._id
                }}
                    initialSchema={schema}
                    submitButtonText={"update pricing"}
                    onSubmitFunction={handleSubmit}
                    loading={loading}
                    formInputs={inputList}
                />

            </Template>
        </div>
    )
}


export default UpdateSubscription