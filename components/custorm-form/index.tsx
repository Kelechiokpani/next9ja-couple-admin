import React, {Fragment, ReactNode, useEffect} from 'react';
import {Field, Formik, FormikHelpers} from 'formik';
import styled from 'styled-components';
import {Button} from 'primereact/button';
import {ObjectSchema} from 'yup';
import theme from '../helpers/theme';

export interface IFormInput {
	label?:string;
	name: string;
	options?: object;
	icon?: ReactNode;
	placeholder: string;
	as: any;
}

export interface IFormValues {
	[key: string|number]: string|number; // Define a string type for each key in the object
}



interface IForm {
	initialValues: IFormValues; // Use the IFormValues interface to define the type of initialValues
	initialSchema: ObjectSchema<any>;
	AfterSubmitButton?: ReactNode;
	BeforeSubmitButton?: ReactNode;
	onSubmitFunction: (values: IFormValues, formikHelpers: FormikHelpers<IFormValues>) => void; // Update the type of onSubmitFunction to use IFormValues
	loading?: boolean;
	enableReinitialize?: boolean;
	formInputs: Array<IFormInput>;
	submitButtonIcon?: ReactNode;
	submitButtonText?: string;
	onInputChange?: (field: string, value: string) => any;
	validateOnMount?: boolean;

}


const defaultProps = {
	validateOnMount: true,
	submitButtonText: 'Submit',
	options: {},
};

const CustomForm = ({
						initialValues, initialSchema, AfterSubmitButton, BeforeSubmitButton, onSubmitFunction, loading, onInputChange, enableReinitialize, validateOnMount, formInputs, submitButtonText,}: IForm) => {
	useEffect(()=>{
		// console.log(submitButtonText)
	},[])
	return (
	 <>
		 <Formik
			validateOnMount={validateOnMount}
			enableReinitialize={enableReinitialize}
			initialValues={initialValues}
			validationSchema={initialSchema}
			submitButtonText={submitButtonText}
			validateOnChange
			validateOnBlur
			onSubmit={onSubmitFunction}
		 >
			 {({
					 errors,
					 setFieldTouched,
					 values,
					 setFieldValue,
					 touched,
					 handleBlur,
					 handleSubmit,
					 isValid
				 }) => (
				<Form onSubmit={handleSubmit} >
					{formInputs.map(({ name, icon, placeholder,label, as, options }) =>
					 <Fragment key={name}>
						 <Field
							key={name}
							errors={errors}
							onBlur={handleBlur}
							touched={touched}
							options={options}
							value={values[name]} // Access the value directly from the values object
							onChange={(field: string, value: string) => {
								setFieldTouched(field, true);
								setFieldValue(field, value);
								onInputChange?.(field, value)
							}}

							icon={icon}
							as={as}
							{...options}
							placeholder={placeholder}
							name={name}
							label={label}
						 />
					
						 
						 </Fragment>)}
					<>
						{BeforeSubmitButton}
						<FormButtonStyle>
							<Button label={submitButtonText} loading={loading} disabled={!isValid} style={{
								background: "#633889",
								// background: "#FFC69D",
								width: '10em',
								height: '2.5em',
								color: theme.white,
								borderRadius: theme.radius
							}} className="p-button-raised" type="submit"></Button>
							
						</FormButtonStyle>
						{AfterSubmitButton}
					</>
				</Form>
			 )}
		 </Formik>
	 </>
	);
};
CustomForm.defaultProps = defaultProps;
const FormButtonStyle = styled.div`
  margin-top: 10px;
  display: flex;
  justify-content: center;
  align-items: center;
`;
const Form = styled.form`
 display: flex;
 min-width: 100%;
 flex-direction: column;

`

export default CustomForm;
