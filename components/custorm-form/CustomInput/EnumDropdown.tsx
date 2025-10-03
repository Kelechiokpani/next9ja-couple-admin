import React from 'react';
import styled from 'styled-components';
import {Dropdown} from 'primereact/dropdown';
import theme from '../../helpers/theme';

type name = string;
type touched = { [key in name]: boolean };
type errors = { [key in name]: string };

export interface IInput {
    label?: string,
    icon?: React.ReactNode,
    inputStyle?: HTMLStyleElement,
    touched?: touched
    name: name
    value: string
    formatValue?: (value: string) => string
    errors?: errors
    placeholder: string
    // options?: string[];
    options?: { label: string, value: string }[];
    onChange: (name: string, value: string) => void
}

const defaults = {
    touched: {},
    errors: {},
    value: '',
    onChange: () => {},
    options: [],
};


const EnumDropdown = ({
                       placeholder,
                       onChange,
                       value,
                       options,
                       touched,
                       formatValue,
                       name,
                       errors,
                       label
                   }: IInput & typeof defaults) => {


    const handleChange = (e: { value: string }) => {
        onChange(name, e.value);
    }


    return (
        <Container style={{marginTop:"1rem"}}>
            <InputElementContainer>
                {label && (
                    <label htmlFor={placeholder} className="block text-900 text-sm mb-1">
                        {label}
                    </label>
                )}

                <StyledTextInput className="">
                    <CustormDropdown
                        placeholder={placeholder}
                        optionLabel="name"
                        value={value}
                        options={options || []}
                        onChange={handleChange}
                    />
                </StyledTextInput>
            </InputElementContainer>
            <ErrorMessageContainer>
                <ErrorMessageDisplay>{touched[name] && errors[name] ? errors[name] : null}</ErrorMessageDisplay>
            </ErrorMessageContainer>
        </Container>
    );
};

EnumDropdown.defaultProps = defaults;

const CustormDropdown = styled(Dropdown)`
    width: 100%;
`;

const InputElementContainer = styled.div`
    min-width: 100%;
    
    input {
        width: inherit;
    }
    [name="email"], [name="password"], [name="emailOrPhone"] {
        text-transform: none;
    }
`;

const StyledTextInput = styled.div`
    display: flex;
    flex-direction: column;
    gap: 3.4rem;
    //margin-top: 1rem;
`;

const Container = styled.div``;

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

export default EnumDropdown;
