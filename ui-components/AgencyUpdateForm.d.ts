import * as React from "react";
import { GridProps, SelectFieldProps, SwitchFieldProps, TextFieldProps } from "@aws-amplify/ui-react";
import { Agency } from "./graphql/types";
export declare type EscapeHatchProps = {
    [elementHierarchy: string]: Record<string, unknown>;
} | null;
export declare type VariantValues = {
    [key: string]: string;
};
export declare type Variant = {
    variantValues: VariantValues;
    overrides: EscapeHatchProps;
};
export declare type ValidationResponse = {
    hasError: boolean;
    errorMessage?: string;
};
export declare type ValidationFunction<T> = (value: T, validationResponse: ValidationResponse) => ValidationResponse | Promise<ValidationResponse>;
export declare type AgencyUpdateFormInputValues = {
    agencyId?: string;
    name?: string;
    accountType?: string;
    email?: string;
    abn?: string;
    phone?: string;
    logo?: string;
    address?: string;
    isBranch?: boolean;
    parentAgencyId?: string;
};
export declare type AgencyUpdateFormValidationValues = {
    agencyId?: ValidationFunction<string>;
    name?: ValidationFunction<string>;
    accountType?: ValidationFunction<string>;
    email?: ValidationFunction<string>;
    abn?: ValidationFunction<string>;
    phone?: ValidationFunction<string>;
    logo?: ValidationFunction<string>;
    address?: ValidationFunction<string>;
    isBranch?: ValidationFunction<boolean>;
    parentAgencyId?: ValidationFunction<string>;
};
export declare type PrimitiveOverrideProps<T> = Partial<T> & React.DOMAttributes<HTMLDivElement>;
export declare type AgencyUpdateFormOverridesProps = {
    AgencyUpdateFormGrid?: PrimitiveOverrideProps<GridProps>;
    agencyId?: PrimitiveOverrideProps<TextFieldProps>;
    name?: PrimitiveOverrideProps<TextFieldProps>;
    accountType?: PrimitiveOverrideProps<SelectFieldProps>;
    email?: PrimitiveOverrideProps<TextFieldProps>;
    abn?: PrimitiveOverrideProps<TextFieldProps>;
    phone?: PrimitiveOverrideProps<TextFieldProps>;
    logo?: PrimitiveOverrideProps<TextFieldProps>;
    address?: PrimitiveOverrideProps<TextFieldProps>;
    isBranch?: PrimitiveOverrideProps<SwitchFieldProps>;
    parentAgencyId?: PrimitiveOverrideProps<TextFieldProps>;
} & EscapeHatchProps;
export declare type AgencyUpdateFormProps = React.PropsWithChildren<{
    overrides?: AgencyUpdateFormOverridesProps | undefined | null;
} & {
    agencyId?: string;
    agency?: Agency;
    onSubmit?: (fields: AgencyUpdateFormInputValues) => AgencyUpdateFormInputValues;
    onSuccess?: (fields: AgencyUpdateFormInputValues) => void;
    onError?: (fields: AgencyUpdateFormInputValues, errorMessage: string) => void;
    onChange?: (fields: AgencyUpdateFormInputValues) => AgencyUpdateFormInputValues;
    onValidate?: AgencyUpdateFormValidationValues;
} & React.CSSProperties>;
export default function AgencyUpdateForm(props: AgencyUpdateFormProps): React.ReactElement;
