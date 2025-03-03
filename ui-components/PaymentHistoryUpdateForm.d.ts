import * as React from "react";
import { GridProps, SwitchFieldProps, TextFieldProps } from "@aws-amplify/ui-react";
import { PaymentHistory } from "./graphql/types";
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
export declare type PaymentHistoryUpdateFormInputValues = {
    paymentHistoryId?: string;
    date?: string;
    amount?: number;
    paid?: boolean;
};
export declare type PaymentHistoryUpdateFormValidationValues = {
    paymentHistoryId?: ValidationFunction<string>;
    date?: ValidationFunction<string>;
    amount?: ValidationFunction<number>;
    paid?: ValidationFunction<boolean>;
};
export declare type PrimitiveOverrideProps<T> = Partial<T> & React.DOMAttributes<HTMLDivElement>;
export declare type PaymentHistoryUpdateFormOverridesProps = {
    PaymentHistoryUpdateFormGrid?: PrimitiveOverrideProps<GridProps>;
    paymentHistoryId?: PrimitiveOverrideProps<TextFieldProps>;
    date?: PrimitiveOverrideProps<TextFieldProps>;
    amount?: PrimitiveOverrideProps<TextFieldProps>;
    paid?: PrimitiveOverrideProps<SwitchFieldProps>;
} & EscapeHatchProps;
export declare type PaymentHistoryUpdateFormProps = React.PropsWithChildren<{
    overrides?: PaymentHistoryUpdateFormOverridesProps | undefined | null;
} & {
    paymentHistoryId?: string;
    paymentHistory?: PaymentHistory;
    onSubmit?: (fields: PaymentHistoryUpdateFormInputValues) => PaymentHistoryUpdateFormInputValues;
    onSuccess?: (fields: PaymentHistoryUpdateFormInputValues) => void;
    onError?: (fields: PaymentHistoryUpdateFormInputValues, errorMessage: string) => void;
    onChange?: (fields: PaymentHistoryUpdateFormInputValues) => PaymentHistoryUpdateFormInputValues;
    onValidate?: PaymentHistoryUpdateFormValidationValues;
} & React.CSSProperties>;
export default function PaymentHistoryUpdateForm(props: PaymentHistoryUpdateFormProps): React.ReactElement;
