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
import {removeUnchangedKeys} from "../../../components/helpers";


const UPDATE_SEASON = gql`
    mutation UpdateSeason($title: String, $seasonId: ID!, $subTitle: String, $description: String) {
        updateSeason(title: $title, seasonId: $seasonId, subTitle: $subTitle, description: $description)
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



const UpdateSeasons = ({visible, setVisible, title, updateDetails}: any) => {
    const toast = useRef<any>(null);
    const prevValuesRef = useRef<any>({});

    const [UpdateSeason, {loading, error}] = useMutation(UPDATE_SEASON, {
        refetchQueries: [{query: GET_SEASONS}],
        onCompleted: async (data) => {
            await toast.current.show({
                severity: 'success',
                summary: 'success',
                detail: `${data?.updateSeason}`,
                life: 10000,
            });
            setVisible(false);
        },

    });



    const handleSubmit = async (payload: IFormValues, helpers: FormikHelpers<IFormValues>) => {
        const original = {
            title: updateDetails?.title,
            subTitle: updateDetails?.subTitle,
            description: updateDetails?.description
        }

        const updated = {
            title: payload.title,
            subTitle: payload.subTitle,
            description: payload.description,
        }

        const payloadData = removeUnchangedKeys(original, updated)

        try{
            await UpdateSeason({
                variables:{...payloadData, seasonId: updateDetails?._id}
            })
        }catch(error){
            console.log(error)
        }
    };

    return (
        <div>
            <Toast ref={toast}/>
            <Template visible={visible} setVisible={setVisible} title={title}>
                <CustomForm
                    enableReinitialize
                    initialValues={{
                        title: updateDetails?.title,
                        subTitle: updateDetails?.subTitle,
                        description: updateDetails?.description,
                        seasonId: updateDetails?._id
                    }}
                    initialSchema={schema}
                    submitButtonText={"update"}
                    onSubmitFunction={handleSubmit}
                    loading={loading}
                    formInputs={inputList}
                />
            </Template>
        </div>
    )
}


export default UpdateSeasons