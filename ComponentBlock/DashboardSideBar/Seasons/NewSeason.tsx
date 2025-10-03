import CustomForm, {IFormInput, IFormValues} from "../../../components/custorm-form";
import React, {useRef} from "react";
import {gql, useMutation} from "@apollo/client";
import * as yup from "yup";
import Input from "../../../components/custorm-form/inputs/input";
import TextArea from "../../../components/custorm-form/inputs/textArea";
import {GET_SEASONS} from "../../../components/GraphQl/Query";
import {FormikHelpers} from "formik";
import {Toast} from "primereact/toast";
import Template from "../../../components/Dialog/CustomDialog";



const CREATE_NEW_SEASON = gql`
    mutation AddSeason($data: createSeasonInput!) {
        addSeason(data: $data)
    }
`;


const schema = yup.object({
    title: yup.string().required("title is required"),
    subTitle: yup.string().required("tagLine is required"),
    description: yup.string().required("description is required"),
});



const inputList: Array<IFormInput> = [
    {
        name: "title",
        as: Input,
        placeholder: "Season Title",
        label: 'Season Title'
    },
    {
        name: "subTitle",
        as: Input,
        placeholder: "Season TagLine",
        label: 'Season TagLine'
    },
    {
        name: "description",
        as: TextArea,
        placeholder: "Season Description",
        label: 'Season Description'
    },
];



const NewSeason = ({visible, setVisible, title}: any) => {
    const toast = useRef<any>(null);
    const [AddSeason, {data, loading, error}] = useMutation(CREATE_NEW_SEASON, {
        refetchQueries: [{query: GET_SEASONS}],
        onCompleted: async (data) => {
            setVisible(false);
            localStorage.removeItem('formData');
            await toast.current.show({
                severity: 'success',
                summary: 'success',
                detail: `${data?.addSeason}`,
                life: 10000,
            });

        },

    });


    const handleSubmit = async (payload: IFormValues, helpers: FormikHelpers<IFormValues>) => {
        try{
            await AddSeason({variables: {data: {...payload}}}
            )}catch(error){
            console.log(error)
        }

    };


    return (
        <div>
            <Toast ref={toast}/>
            <Template visible={visible} setVisible={setVisible} title={title}>
                <CustomForm
                    enableReinitialize
                    initialValues={{title: "", subTitle:"", description: ""}}
                    initialSchema={schema}
                    submitButtonText={"create"}
                    onSubmitFunction={handleSubmit}
                    loading={loading}
                    formInputs={inputList}
                />
            </Template>
        </div>
    )
}


export default NewSeason