import * as React from "react";
import { GridProps, SwitchFieldProps, TextFieldProps } from "@aws-amplify/ui-react";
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
export declare type PaymentHistoryCreateFormInputValues = {
    paymentHistoryId?: string;
    date?: string;
    amount?: number;
    paid?: boolean;
};
export declare type PaymentHistoryCreateFormValidationValues = {
    paymentHistoryId?: ValidationFunction<string>;
    date?: ValidationFunction<string>;
    amount?: ValidationFunction<number>;
    paid?: ValidationFunction<boolean>;
};
export declare type PrimitiveOverrideProps<T> = Partial<T> & React.DOMAttributes<HTMLDivElement>;
export declare type PaymentHistoryCreateFormOverridesProps = {
    PaymentHistoryCreateFormGrid?: PrimitiveOverrideProps<GridProps>;
    paymentHistoryId?: PrimitiveOverrideProps<TextFieldProps>;
    date?: PrimitiveOverrideProps<TextFieldProps>;
    amount?: PrimitiveOverrideProps<TextFieldProps>;
    paid?: PrimitiveOverrideProps<SwitchFieldProps>;
} & EscapeHatchProps;
export declare type PaymentHistoryCreateFormProps = React.PropsWithChildren<{
    overrides?: PaymentHistoryCreateFormOverridesProps | undefined | null;
} & {
    clearOnSuccess?: boolean;
    onSubmit?: (fields: PaymentHistoryCreateFormInputValues) => PaymentHistoryCreateFormInputValues;
    onSuccess?: (fields: PaymentHistoryCreateFormInputValues) => void;
    onError?: (fields: PaymentHistoryCreateFormInputValues, errorMessage: string) => void;
    onChange?: (fields: PaymentHistoryCreateFormInputValues) => PaymentHistoryCreateFormInputValues;
    onValidate?: PaymentHistoryCreateFormValidationValues;
} & React.CSSProperties>;
export default function PaymentHistoryCreateForm(props: PaymentHistoryCreateFormProps): React.ReactElement;
