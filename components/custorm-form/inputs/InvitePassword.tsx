'use client';
import React, { ReactNode } from 'react';
import styled from 'styled-components';
import { Password } from 'primereact/password';
import theme from "../../helpers/theme";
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

const InvitePassword = ({ placeholder, onChange = () => undefined, value = '', options = {}, label, touched = {}, formatValue, name, errors = {} }: IInput) => {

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


                <StyledTextInput className="">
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

        </Container>
    );
};

const StyledPassword = styled(Password)`
    position: relative;
    input {
        position: relative;
        //width: 22.3rem;
        //width: 100%;
        width: 33.5rem;
        padding-right: 2rem;

        //@media (min-width: 460px) {
        //    width: 16rem;
        //}
        
        //@media (min-width: 600px) {
        //    width: 21.5rem; /* For smaller phones like iPhone 5, SE */
        //}
        //
        //@media (min-width: 834px) {
        //    width: 21rem; /* For mid-sized phones and smaller tablets */
        //}
        //
        //@media  (max-width: 1199px) {
        //    width: 18rem; /* For larger phones and tablets in portrait */
        //}
        //
        //@media  (max-width: 1200px) {
        //    width: 18rem; /* For larger phones and tablets in portrait */
        //}
       
    }

    .p-password {
        position: relative;
    }

    .p-password .p-password-toggle-icon {
        right: 1rem; /* Adjust position as needed */
    }
    
    .p-input-icon{
        position: absolute;
        right: 1rem;
        top:1rem
        //display:none;
    }

  
    

    //@media (max-width: 480px) {
    //    input {
    //        width: calc(33.5rem - 13rem);
    //    }
    //}
    //
    //@media (max-width: 600px) {
    //    //width: 15rem; /* For smaller phones like iPhone 5, SE */
    //    input {
    //        width: calc(33.5rem - 10rem);
    //    }
    //}
    //
    //@media (max-width: 834px) {
    //    //width: 20rem; /* For mid-sized phones and smaller tablets */
    //    input {
    //        width: calc(33.5rem - 13rem);
    //    }
    //}
    //
    
`;

const InputElementContainer = styled.div`
    //min-width: 100%;
    
    .p-password input {
        //width: 22.3rem;
        position: relative;
        //width: inherit;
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
    margin-top: 1rem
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



export default InvitePassword;
