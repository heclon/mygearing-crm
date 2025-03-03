import * as React from "react";
import { GridProps, TextFieldProps } from "@aws-amplify/ui-react";
import { TotalMonthlyPayment } from "./graphql/types";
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
export declare type TotalMonthlyPaymentUpdateFormInputValues = {
    totalMonthlyPaymentId?: string;
    interest?: number;
    principal?: number;
    total?: number;
};
export declare type TotalMonthlyPaymentUpdateFormValidationValues = {
    totalMonthlyPaymentId?: ValidationFunction<string>;
    interest?: ValidationFunction<number>;
    principal?: ValidationFunction<number>;
    total?: ValidationFunction<number>;
};
export declare type PrimitiveOverrideProps<T> = Partial<T> & React.DOMAttributes<HTMLDivElement>;
export declare type TotalMonthlyPaymentUpdateFormOverridesProps = {
    TotalMonthlyPaymentUpdateFormGrid?: PrimitiveOverrideProps<GridProps>;
    totalMonthlyPaymentId?: PrimitiveOverrideProps<TextFieldProps>;
    interest?: PrimitiveOverrideProps<TextFieldProps>;
    principal?: PrimitiveOverrideProps<TextFieldProps>;
    total?: PrimitiveOverrideProps<TextFieldProps>;
} & EscapeHatchProps;
export declare type TotalMonthlyPaymentUpdateFormProps = React.PropsWithChildren<{
    overrides?: TotalMonthlyPaymentUpdateFormOverridesProps | undefined | null;
} & {
    totalMonthlyPaymentId?: string;
    totalMonthlyPayment?: TotalMonthlyPayment;
    onSubmit?: (fields: TotalMonthlyPaymentUpdateFormInputValues) => TotalMonthlyPaymentUpdateFormInputValues;
    onSuccess?: (fields: TotalMonthlyPaymentUpdateFormInputValues) => void;
    onError?: (fields: TotalMonthlyPaymentUpdateFormInputValues, errorMessage: string) => void;
    onChange?: (fields: TotalMonthlyPaymentUpdateFormInputValues) => TotalMonthlyPaymentUpdateFormInputValues;
    onValidate?: TotalMonthlyPaymentUpdateFormValidationValues;
} & React.CSSProperties>;
export default function TotalMonthlyPaymentUpdateForm(props: TotalMonthlyPaymentUpdateFormProps): React.ReactElement;
