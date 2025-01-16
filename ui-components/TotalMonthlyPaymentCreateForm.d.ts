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
export declare type TotalMonthlyPaymentCreateFormInputValues = {
    totalMonthlyPaymentId?: string;
    interest?: number;
    principal?: number;
    total?: number;
};
export declare type TotalMonthlyPaymentCreateFormValidationValues = {
    totalMonthlyPaymentId?: ValidationFunction<string>;
    interest?: ValidationFunction<number>;
    principal?: ValidationFunction<number>;
    total?: ValidationFunction<number>;
};
export declare type PrimitiveOverrideProps<T> = Partial<T> & React.DOMAttributes<HTMLDivElement>;
export declare type TotalMonthlyPaymentCreateFormOverridesProps = {
    TotalMonthlyPaymentCreateFormGrid?: PrimitiveOverrideProps<GridProps>;
    totalMonthlyPaymentId?: PrimitiveOverrideProps<TextFieldProps>;
    interest?: PrimitiveOverrideProps<TextFieldProps>;
    principal?: PrimitiveOverrideProps<TextFieldProps>;
    total?: PrimitiveOverrideProps<TextFieldProps>;
} & EscapeHatchProps;
export declare type TotalMonthlyPaymentCreateFormProps = React.PropsWithChildren<{
    overrides?: TotalMonthlyPaymentCreateFormOverridesProps | undefined | null;
} & {
    clearOnSuccess?: boolean;
    onSubmit?: (fields: TotalMonthlyPaymentCreateFormInputValues) => TotalMonthlyPaymentCreateFormInputValues;
    onSuccess?: (fields: TotalMonthlyPaymentCreateFormInputValues) => void;
    onError?: (fields: TotalMonthlyPaymentCreateFormInputValues, errorMessage: string) => void;
    onChange?: (fields: TotalMonthlyPaymentCreateFormInputValues) => TotalMonthlyPaymentCreateFormInputValues;
    onValidate?: TotalMonthlyPaymentCreateFormValidationValues;
} & React.CSSProperties>;
export default function TotalMonthlyPaymentCreateForm(props: TotalMonthlyPaymentCreateFormProps): React.ReactElement;
