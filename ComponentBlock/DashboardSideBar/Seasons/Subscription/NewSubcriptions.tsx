import React, {useRef} from "react";
import {gql, useMutation} from "@apollo/client";
import {Toast} from "primereact/toast";
import {FormikHelpers} from "formik";
import * as yup from "yup";
import CustomForm, {IFormInput, IFormValues} from "../../../../components/custorm-form";
import EnumDropdown from "../../../../components/custorm-form/CustomInput/EnumDropdown";
import Template from "../../../../components/Dialog/CustomDialog";
import {GET_SERVICE_PRICING} from "../../../../components/GraphQl/Query";
import {useRouter} from "next/router";
import NumberInput from "../../../../components/custorm-form/inputs/numberINput";


const CREATE_SERVICE_PRICING = gql`
    mutation AddPricing($data: IPricingInput!) {
        addPricing(data: $data)
    }
`;


export const enumValues = [
    { name: "Day", value: "day" },
    { name: "Hour", value: "hour" },
    { name: "Minute", value: "min" },
    { name: "Month", value: "month" },
    { name: "Week", value: "week" },
    { name: "Year", value: "year" }
];


const schema = yup.object({
    amount: yup.string().required(),
    discount: yup.number().required(),
    duration: yup.number().required(),
    unit: yup.string().required(),
    // unit: yup.string().required().oneOf(enumValues),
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



const NewSubscription = ({seasonId, visible, setVisible, title}:any)=>{
    const toast = useRef<any>(null);
    const router = useRouter();
    // const { seasonId} = router.query

    const [AddPricing, {data, loading, error}] = useMutation(CREATE_SERVICE_PRICING, {
        refetchQueries: [{query: GET_SERVICE_PRICING, variables:{seasonId:seasonId}}],
        onCompleted: async (data) => {
            console.log(data,"success")
            await toast.current.show({
                severity: 'success',
                summary: 'success',
                detail: `${data?.addPricing}`,
                life: 10000,
            });
            setVisible(false);
        },
    });


    const handleSubmit = async (payload: IFormValues, helpers: FormikHelpers<IFormValues>) => {
        AddPricing({variables: {data: {
                    amount: Number(payload.amount),
                    discount:Number(payload.discount as number / 100),
                    duration: parseFloat(payload.duration as string),
                    unit: payload.unit.toString(),
                    seasonId: seasonId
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
                    initialValues={{amount: "", discount: "", duration:"", unit:"", seasonId:seasonId}}
                    initialSchema={schema}
                    submitButtonText={"creating"}
                    onSubmitFunction={handleSubmit}
                    loading={loading}
                    formInputs={inputList}
                />

            </Template>
        </div>
    )
}


export default NewSubscription