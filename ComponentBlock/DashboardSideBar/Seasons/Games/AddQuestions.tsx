import React, {useRef, useState} from 'react';
import { InputText } from 'primereact/inputtext';
import { InputTextarea } from 'primereact/inputtextarea';
import { Button } from 'primereact/button';
import {GiAbstract019} from "react-icons/gi";
import {gql, useMutation} from "@apollo/client";
import {useRouter} from "next/router";
import {useFormik} from "formik";
import {Toast} from "primereact/toast";
import * as Yup from 'yup';
import {InputNumber} from "primereact/inputnumber";
import {RadioButton} from "primereact/radiobutton";
import {Checkbox} from "primereact/checkbox";



export const ADD_GAMES_MUTATION = gql`
    mutation AddQuestion($data: createQuestionInput!) {
        addQuestion(data: $data)
    }
`


interface QuestionData {
    answer: string;
    options: string[];
    question: string;
    seasonId: string;
}


const validationSchema = Yup.object().shape({
    question: Yup.string().required('Question is required'),
    answer: Yup.string().required('Correct Answer is required'),
    amount: Yup.string().required('amount is required'),

});


const QuestionForm: React.FC = () => {
    const router = useRouter();
    const toast = useRef<any | null>(null);
    const { seasonId} = router.query

    const [correctAnswerIndex, setCorrectAnswerIndex] = useState<number | null>(null);

    const [AddQuestion, {loading}] = useMutation<any>(ADD_GAMES_MUTATION, {
        awaitRefetchQueries: true,
        onCompleted: async (data) => {
            toast.current.show({
                severity: 'success',
                summary: 'success',
                detail: `Games Uploaded successfully`,
                life: 30000
            });
            formik.resetForm();
        },
    });


    const handleOptionChange = (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
        const options:any = [...formik.values.options];
        options[index] = e.target.value;
        formik.setFieldValue('options', options);
    };



    const handleAddOption = () => {
        const emptyOptionIndex = formik.values.options.findIndex((option:any )=> option.trim() === '');

        if (emptyOptionIndex !== -1) {
            toast.current.show({
                severity: 'info',
                summary: 'Validation Error',
                detail: `Option ${emptyOptionIndex + 1} is empty. Please fill it before adding a new option.`,
                life: 3000,
            });
        } else {
            formik.setFieldValue('options', [...formik.values.options, '']);
        }
    };

    const handleRemoveOption = (index: number) => {
        const options = [...formik.values.options];
        options.splice(index, 1);
        formik.setFieldValue('options', options);
    };


    const formik = useFormik({
        initialValues: {
            answer: "",
            amount: 0,
            options: [],
            question: '',
            seasonId:seasonId
        },
        validationSchema,
        onSubmit: async (values) => {
            if (values.options.length === 0) {
                toast.current.show({
                    severity: 'info',
                    summary: 'Validation Error',
                    detail: "Answer option is required",
                    life: 1000,
                });
                return;
            }

            try {
              await AddQuestion({
                    variables: {
                        data: {
                            options: values.options,
                            seasonId:seasonId,
                            answer: values.answer,
                            question: values.question,
                            // amount: parseFloat(values.amount) || 0,
                            amount: Number(values.amount),
                            // amount: values.amount,
                        }
                    }
                })
            } catch (error: any) {
                console.log(error, "error")
            }

        },
    });




    const handleCorrectAnswerChange = (value: string) => {
        formik.setFieldValue('answer', value);
        console.log('Selected Correct Answer:', value); // Log the selected answer
    };


    return (
        <div>
            <Toast ref={toast}/>
            <div className=" p-4 shadow-2 border-round" style={{
                backgroundColor: "rgba(255,255,255,0.41)",
                backdropFilter: "blur(5px)", boxShadow: "0 25px 50px -12px rgba(0,0,0,0.25)"
            }}>
                <div className="grid formgrid p-fluid">
                    <div className="field mb-4 col-12 md:col-6">

                        <div className="text-900 field mb-4 col-12 md:col-12">
                            <label htmlFor="amount">Amount</label>
                            <InputNumber
                                inputId="integeronly"
                                id="amount"
                                name="amount"
                                value={formik.values.amount}
                                onValueChange={(e) => formik.setFieldValue('amount', e.value || 0)} // Ensure value is a number
                            />
                            {formik.errors.amount && formik.touched.amount && (
                                <div className="text-red-500 text-xs mt-2">{formik.errors.amount}</div>
                            )}
                        </div>


                        <div className="text-900 field mb-4 col-12 md:col-12">
                            <label htmlFor="question">Question</label>
                            <InputTextarea id="question" name="question"
                                           value={formik.values.question}
                                           onChange={formik.handleChange}/>
                            {formik.errors.question && formik.touched.question && (
                                <div className="text-red-500 text-xs mt-2">{formik.errors.question}</div>
                            )}
                        </div>

                        <div className="text-900 field mb-4 col-12 md:col-12">
                            <label htmlFor="answer">Correct Answer</label>
                            <InputText id="answer" name="answer"
                                       value={formik.values.answer} onChange={formik.handleChange}
                            />
                            {formik.errors.answer && formik.touched.answer && (
                                <div className="text-red-500 text-xs mt-2">{formik.errors.answer}</div>
                            )}
                        </div>


                        <div className="text-900 field mb-4 col-12 md:col-12">

                            <div>
                                <label> Answer Options</label>
                                {formik.values.options.map((option, index) => (
                                    <div key={index} className="text-900 p-inputgroup mt-3">
                                        <InputText value={option}
                                                   onChange={(e) => handleOptionChange(e, index)}/>
                                        <Button icon="pi pi-times"
                                                onClick={() => handleRemoveOption(index)}
                                                className="font-bold"/>

                                        {/*<Button*/}
                                        {/*    label={correctAnswerIndex === index ? 'Correct' : 'Set Correct'}*/}
                                        {/*    onClick={() => handleCorrectAnswerSelection(index)}*/}
                                        {/*    className={`ml-2 ${correctAnswerIndex === index ? 'p-button-success' : 'p-button-secondary'}`}*/}
                                        {/*/>*/}

                                        <Button
                                            label={`correct Answer`}
                                            onClick={() => handleCorrectAnswerChange(option)}
                                            className={`ml-2 font-normal text-sm ${formik.values.answer === option ? 'bg-green-600' : 'bg-indigo-100 text-900 '}`}
                                        />

                                    </div>

                                ))}
                            </div>

                            <Button icon="pi pi-plus" label="add options" onClick={handleAddOption}
                                    className=" mt-2 font-normal lg:w-6 "/>

                        </div>


                    </div>

                    <div className="field mb-4 col-12 md:col-6">
                        <div className="  border-round p-4">
                            <div className="flex justify-content-between align-items-center mb-5">
                                <span
                                    className="text-2xl text-900 font-bold">Question Preview</span>
                            </div>

                            <div className="mb-5">
                                <p className=" text-900 text-1xl font-bold mr-2 mb-1 md:mb-2">Question</p>
                                <p className=" text-900 font-normal mr-2 mb-1 md:mb-2 capitalize">
                                    {formik?.values?.question}</p>
                            </div>

                            <div className="mb-5">
                                <p className=" text-900 text-1xl font-bold mr-2 mb-1 md:mb-2">Correct
                                    Answer</p>
                                <p className=" text-green-700 text-2xl font-bold mr-2 mb-1 md:mb-2 capitalize">
                                    <GiAbstract019 className="text-2xl mr-2"/>
                                    {formik?.values?.answer}</p>
                            </div>


                            <p className=" text-900 text-1xl font-bold mr-2 mb-1 md:mb-2">Answer
                                Options</p>

                            <ul className=" p-0 mt-4">
                                {formik.values.options.map((option, index) => (
                                    <li key={index}
                                        className=" capitalize flex flex-column md:flex-row md:align-items-center md:justify-content-between mb-3">

                                     <span
                                         className="inline-block text-900 font-medium mr-2 mb-1 md:mb-0">{index + 1}. {option}</span>

                                    </li>
                                ))}


                            </ul>
                        </div>

                        <div className="field mb-4 col-12 md:col-12 flex justify-content-end">

                            <Button type="button"
                                    onClick={() => formik.handleSubmit()}
                                    label={loading ? 'Please Wait' : 'upload questions'}
                                    icon="pi pi-cloud-upload"
                                    className="w-auto mt-3  border-none"
                            />

                        </div>
                    </div>


                </div>
            </div>
        </div>


    );
};

export default QuestionForm;
