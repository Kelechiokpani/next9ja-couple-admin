import React, { ReactNode } from "react";
import styled from "styled-components";
import { InputText } from "primereact/inputtext";
import theme from "../../helpers/theme";
import { Button } from "primereact/button";
import { boolean } from "yup";
import UploadBtnIcon from "../../../public/dashboard/uploadButtonIcon.png";

interface CustomBtnProps {
  loading?: boolean;
  disabled?: boolean;
  value?: string;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => any;
  options?: {};
  text?: string;
}

const CustomBtn: React.FC<CustomBtnProps> = ({
  loading,
  disabled,
  onClick,
  text,
}) => {
  function handleClick(e: React.MouseEvent<HTMLButtonElement>) {
    onClick && onClick(e);
  }

  return (
    <CustomButton loading={loading} disabled={disabled} onClick={handleClick}>
      {!loading && (
        <span
          className={`border-[1px] border-[${theme.primary}] p-1 rounded-full`}
        >
          {/*<img className="h-8" src={UploadBtnIcon.src} alt="Upload Icon" />*/}
        </span>
      )}
      {text}
    </CustomButton>
  );
};

const CustomButton = styled(Button)`
  background-color: ${theme.white};
  border: 1px solid ${theme.primary};
  border-radius: 2rem;
  font-weight: 700;
  font-size: 1.2rem;
  padding: 0.2rem;
  color: ${theme.secondary};
  padding-right: 1rem;
  display: flex;
  width: fit-content;
  flex-direction: row;
  gap: 1rem;

  &:hover {
    background-color: ${theme.light} !important;
    border: 1px solid ${theme.primary} !important;
    color: ${theme.secondary} !important;
  }
`;

export default CustomBtn;
