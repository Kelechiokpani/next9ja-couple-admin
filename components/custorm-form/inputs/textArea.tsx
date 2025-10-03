import React, {ReactNode} from 'react';
import styled from 'styled-components';
import {InputText} from 'primereact/inputtext';
import theme from '../../helpers/theme';
import TextInput from "./textInput";
import {InputTextarea} from "primereact/inputtextarea";

type name = string;
type touched = { [key in name]: boolean };
type errors = { [key in name]: string };

export interface IInput {

    icon?: ReactNode,
    inputStyle?: HTMLStyleElement,
    touched?: touched
    name: name
    value: string
    label?: string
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
    onChange: () => {
    },
    options: {},
};
const TextArea = ({
                      placeholder,
                      onChange,
                      value,
                      options,
                      touched,
                      formatValue,
                      name, label,
                      errors
                  }: IInput & typeof defaults) => {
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

                    <InputTextarea type={placeholder.toLowerCase().includes("password") ? "password" : "text"}
                                   placeholder={placeholder} onChange={handleChange} name={name}
                                   value={value} {...options} rows={5} cols={30}
                    />

                </StyledTextInput>

            </InputElementContainer>
            <ErrorMessageContainer>
                {/*<ErrorMessageDisplay>{touched[name] && errors[name] ? errors[name] : null}</ErrorMessageDisplay>*/}
            </ErrorMessageContainer>
        </Container>
    );
};

TextInput.defaultProps = defaults;


const CustormInputText = styled(InputText)`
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
    margin-top:1rem;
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

export default TextArea;
