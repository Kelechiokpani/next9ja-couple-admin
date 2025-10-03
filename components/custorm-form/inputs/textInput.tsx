import React from 'react';
import styled from 'styled-components';
import { InputText } from 'primereact/inputtext';
import PropTypes from 'prop-types';

interface TextInputProps {
  label: string;
  value: string;
  name:string;
  handleChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}


const TextInput: React.FC<TextInputProps> = ({ label, value, handleChange,name }) => {
  return (
    <StyledTextInput className="p-float-label">
      <InputText
        type="text"
        onChange={handleChange}
        name={name}
        
        value={value}
      />
      <label htmlFor={label} style={{ textTransform: 'capitalize',fontSize:"0.84rem" }}>
        {label}
      </label>
    </StyledTextInput>
  );
};

const StyledTextInput = styled.span`
  /* Add your custom styling here */

`;

TextInput.propTypes = {
  label: PropTypes.string.isRequired,
  name:PropTypes.string.isRequired,
  handleChange: PropTypes.func.isRequired,
  value: PropTypes.string.isRequired,
};

export default TextInput;
