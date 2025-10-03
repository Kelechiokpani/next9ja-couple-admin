'use client';
import React, { ReactNode } from 'react';
import styled from 'styled-components';
import { Password } from 'primereact/password';
import theme from "../../helpers/theme";
import TextInput from "./input";
type name = string;
type touched = { [key in name]: boolean };
type errors = { [key in name]: string };

export interface IInput {
    icon?: ReactNode;
    inputStyle?: HTMLStyleElement;
    touched?: touched;
    name: name;
    value: string;
    label?: string;
    formatValue?: (value: string) => string;
    errors?: errors;
    placeholder: string;
    options?: any;
    onChange: (name: string, value: string) => void;
}


const defaults = {
    touched: {},
    errors: {},
    value: '',
    onChange: () => {},
    options: {},
};


const PasswordInput = ({ placeholder, onChange = () => undefined, value = '', options = {}, label, touched = {}, formatValue, name, errors = {} }: IInput) => {

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        onChange(name, formatValue ? formatValue(e.target.value) : e.target.value);
    };


    return (

    <Container>
        <InputElementContainer>
            {label && (
                <label htmlFor={placeholder} className="block text-900 text-sm mb-1">
                    {label}
                </label>
            )}
            <StyledTextInput>
                <StyledPassword
                    placeholder={placeholder}
                    onChange={handleChange}
                    name={name}
                    value={value}
                    {...options}
                    toggleMask inputId={name}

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

TextInput.defaultProps = defaults;

const Container = styled.div`
    margin-top: 1rem !important;
    //flex: 1;
    
    .p-input-icon-right > .p-inputtext {
        width: 100% !important;
    }
    
`;

const StyledPassword = styled(Password)`
    display: flex;
    flex-direction: column;
    gap: 3.4rem;
    text-transform: capitalize;
    
    input {
        position: relative;
        text-transform:capitalize;
        //width: 22.3rem;
        //width: 100%;
        //padding-right: 2rem;
                
    }

    .p-password {
        position: relative;
    }

    .p-password input {
        //width: 100%;
        //width: 22.3rem;
    }

    .p-password .p-password-toggle-icon {
        right: 1rem; /* Adjust position as needed */
    }
    
    .p-input-icon{
        position: absolute;
        right: 1rem;
        top:1rem
    }
`;

const InputElementContainer = styled.div`
    min-width: 100%;
    input {
        min-width: 100%;
        //width: inherit;
    }
    [name="email"], [name="password"], [name="emailOrPhone"] {
        //text-transform: none;
    }
`;


const StyledTextInput = styled.div`
    display: flex;
    flex-direction: column;
    gap: 3.4rem;
    //margin-top: 1rem
`;



const ErrorMessageContainer = styled.div`
  //margin-bottom: 10px;
`;

const ErrorMessageDisplay = styled.div`
  color: ${theme.error};
  font-size: 11px;
  top: 4px;
  position: relative;
`;



export default PasswordInput;
