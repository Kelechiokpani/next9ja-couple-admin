import React, {ReactNode, useEffect} from 'react';
import styled from 'styled-components';
import {InputText} from 'primereact/inputtext';
import theme from '../../helpers/theme';
import {Calendar} from "primereact/calendar";



type name = string;
type touched = { [key in name]: boolean };
type errors = { [key in name]: string };


export interface IInput {
    label?:string,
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



const Calender = ({
                       placeholder,
                       onChange,
                       value,
                       options,
                       touched,
                       formatValue,
                       name,
                       errors, label
                   }: IInput & typeof defaults) => {



    // const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    //     onChange(name, formatValue ? formatValue(e.target.value) : e.target.value);
    // };

    const handleChange = (e: any) => { // Use appropriate event type
        onChange(name, formatValue ? formatValue(e.value) : e.value);
    };





    return (
        <Container>
            <InputElementContainer>
                {label && (
                    <label htmlFor={placeholder} className="block text-900 text-sm mb-1">
                        {label}
                    </label>
                )}

                <StyledTextInput className="mb-3">
                    <CustormInputText
                        type="text"
                        // type={placeholder.toLowerCase().includes("password") ? "password" : "text"}
                        placeholder={placeholder} onChange={handleChange} name={name}
                        value={value} {...options}
                        showTime hourFormat="12"
                        selectionMode="range" readOnlyInput hideOnRangeSelection
                    />
                </StyledTextInput>

            </InputElementContainer>

            <ErrorMessageContainer>
                {/*<ErrorMessageDisplay>{ errors[name] ? errors[name] : null}</ErrorMessageDisplay>*/}
            </ErrorMessageContainer>

            {/*<ErrorMessageContainer>*/}
            {/* <ErrorMessageDisplay>{touched[name] && errors[name] ? errors[name] : null}</ErrorMessageDisplay>*/}
            {/*</ErrorMessageContainer>*/}
        </Container>
    );
};


Calender.defaultProps = defaults;


const CustormInputText=styled(Calendar)`
	//padding:12px;
	/* font-size: .8rem; */
`
const InputElementContainer = styled.div`
min-width: 100%;
 input {
	width: inherit;
	 //text-transform: capitalize;
 }
  [name="email"], [name="password"], [name="emailOrPhone"] {
    text-transform: none;
  }
`;
const StyledTextInput = styled.div`
  display: flex;
	flex-direction: column;
	gap: 3.4rem;
	//margin-top: 1rem
`;

const Container = styled.div`

`;
const ErrorMessageContainer = styled.div`
  //margin-bottom: 10px;
`;

const ErrorMessageDisplay = styled.div`
  color: ${theme.error};
  text-transform: capitalize;
  font-size: 11px;
  top: 4px;
  position: relative;
`;

export default Calender;
