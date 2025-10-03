import { Dropdown, DropdownChangeEvent } from 'primereact/dropdown';
import React, { ReactNode, useEffect } from 'react';
import styled from 'styled-components';
import theme from '../../helpers/theme';
type name = string;
type touched = { [key in name]: boolean };
type errors = { [key in name]: string };

export interface IInput {
	icon?: ReactNode,
	inputStyle?: HTMLStyleElement,
	touched?: touched
	name: name
	value: string
	formatValue?: (value: string) => string
	errors?: errors
	placeholder: string
	options?: any
	onChange: (name: string, value: string) => void
}

const defaults = {
	touched: {},
	errors: {},
	value: '',
	onChange: () => {},
	options: {},
};
const Select = ({
									placeholder,
									onChange,
									value,
									options,
									touched,
									name,
									errors
								}: IInput & typeof defaults) => {
	const handleChange = (e:DropdownChangeEvent) => {
		onChange(name, e.value);
	}
	
	return (
	 <Container>
		      <SelectContainer >

				 <label htmlFor={name} style={{textTransform: 'capitalize',fontSize:"0.84rem",color:"#919499" }}>
					{placeholder}
				  </label>
					 <Dropdown value={value} onChange={handleChange}  name={name}
										 placeholder={"Select "+placeholder} options={options?.option}  {...options} style={{fontSize:".8rem!important"}} />


				   </SelectContainer>
			 <ErrorMessageContainer>
				 <ErrorMessageDisplay>{touched[name] && errors[name] ? errors[name] : null}</ErrorMessageDisplay>
			 </ErrorMessageContainer>
	 </Container>
	);
};
const Container = styled.div`

	div {
    width: 100%;
	}

`
const SelectContainer=styled.div`
   width: 100%;
	  display: flex;
    flex-direction: column;
    gap: .4rem;
	
`
const ErrorMessageContainer = styled.div`
  margin-bottom: 10px;
`;
const ErrorMessageDisplay = styled.div`
  color: ${theme.error};
  text-transform: capitalize;
  font-size: 12px;
  top: 4px;
  position: relative;
`;
export default Select;
