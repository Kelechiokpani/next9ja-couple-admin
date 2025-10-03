import React, {ReactNode} from 'react';
import styled from 'styled-components';
import {InputText} from 'primereact/inputtext';
import theme from '../../helpers/theme';
import {InputNumber} from "primereact/inputnumber";
import {mask} from "primereact/utils";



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




const NumberInput = ({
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


    const handleChange = (e: { value: string }) => {
        onChange(name, formatValue ? formatValue(e.value) : e.value);
    };


    return (
        <Container>
            <InputElementContainer>
                {label && (
                    <label htmlFor={placeholder} className="block text-900 text-sm mt-1 mb-1">
                        {label}
                    </label>
                )}

                <StyledTextInput className="">
                    <CustormInputText
                        type={placeholder.toLowerCase().includes("password") ? "password" : "text"}
                        placeholder={placeholder} onChange={handleChange}  name={name}
                        value={value} {...options}
                        // maxLength="4"
                    />
                </StyledTextInput>

            </InputElementContainer>
            <ErrorMessageContainer>
                <ErrorMessageDisplay>{touched[name] && errors[name] ? errors[name] : null}</ErrorMessageDisplay>
            </ErrorMessageContainer>
        </Container>
    );
};

NumberInput.defaultProps = defaults;



const CustormInputText=styled(InputNumber)`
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


`;

const Container = styled.div`

`;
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

export default NumberInput;
