import * as React from "react";
import { GridProps, SelectFieldProps, SwitchFieldProps, TextFieldProps } from "@aws-amplify/ui-react";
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
export declare type AgencyCreateFormInputValues = {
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
export declare type AgencyCreateFormValidationValues = {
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
export declare type AgencyCreateFormOverridesProps = {
    AgencyCreateFormGrid?: PrimitiveOverrideProps<GridProps>;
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
export declare type AgencyCreateFormProps = React.PropsWithChildren<{
    overrides?: AgencyCreateFormOverridesProps | undefined | null;
} & {
    clearOnSuccess?: boolean;
    onSubmit?: (fields: AgencyCreateFormInputValues) => AgencyCreateFormInputValues;
    onSuccess?: (fields: AgencyCreateFormInputValues) => void;
    onError?: (fields: AgencyCreateFormInputValues, errorMessage: string) => void;
    onChange?: (fields: AgencyCreateFormInputValues) => AgencyCreateFormInputValues;
    onValidate?: AgencyCreateFormValidationValues;
} & React.CSSProperties>;
export default function AgencyCreateForm(props: AgencyCreateFormProps): React.ReactElement;
