import * as React from "react";
import { GridProps, TextFieldProps } from "@aws-amplify/ui-react";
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
export declare type LenderCreateFormInputValues = {
    lenderId?: string;
    account?: string;
    name?: string;
    abn?: string;
    email?: string;
    phone?: string;
    address?: string;
};
export declare type LenderCreateFormValidationValues = {
    lenderId?: ValidationFunction<string>;
    account?: ValidationFunction<string>;
    name?: ValidationFunction<string>;
    abn?: ValidationFunction<string>;
    email?: ValidationFunction<string>;
    phone?: ValidationFunction<string>;
    address?: ValidationFunction<string>;
};
export declare type PrimitiveOverrideProps<T> = Partial<T> & React.DOMAttributes<HTMLDivElement>;
export declare type LenderCreateFormOverridesProps = {
    LenderCreateFormGrid?: PrimitiveOverrideProps<GridProps>;
    lenderId?: PrimitiveOverrideProps<TextFieldProps>;
    account?: PrimitiveOverrideProps<TextFieldProps>;
    name?: PrimitiveOverrideProps<TextFieldProps>;
    abn?: PrimitiveOverrideProps<TextFieldProps>;
    email?: PrimitiveOverrideProps<TextFieldProps>;
    phone?: PrimitiveOverrideProps<TextFieldProps>;
    address?: PrimitiveOverrideProps<TextFieldProps>;
} & EscapeHatchProps;
export declare type LenderCreateFormProps = React.PropsWithChildren<{
    overrides?: LenderCreateFormOverridesProps | undefined | null;
} & {
    clearOnSuccess?: boolean;
    onSubmit?: (fields: LenderCreateFormInputValues) => LenderCreateFormInputValues;
    onSuccess?: (fields: LenderCreateFormInputValues) => void;
    onError?: (fields: LenderCreateFormInputValues, errorMessage: string) => void;
    onChange?: (fields: LenderCreateFormInputValues) => LenderCreateFormInputValues;
    onValidate?: LenderCreateFormValidationValues;
} & React.CSSProperties>;
export default function LenderCreateForm(props: LenderCreateFormProps): React.ReactElement;
