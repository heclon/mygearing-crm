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
export declare type BrokerageCreateFormInputValues = {
    brokerageId?: string;
    account?: string;
    name?: string;
    abn?: string;
    phone?: string;
    mobile?: string;
    email?: string;
};
export declare type BrokerageCreateFormValidationValues = {
    brokerageId?: ValidationFunction<string>;
    account?: ValidationFunction<string>;
    name?: ValidationFunction<string>;
    abn?: ValidationFunction<string>;
    phone?: ValidationFunction<string>;
    mobile?: ValidationFunction<string>;
    email?: ValidationFunction<string>;
};
export declare type PrimitiveOverrideProps<T> = Partial<T> & React.DOMAttributes<HTMLDivElement>;
export declare type BrokerageCreateFormOverridesProps = {
    BrokerageCreateFormGrid?: PrimitiveOverrideProps<GridProps>;
    brokerageId?: PrimitiveOverrideProps<TextFieldProps>;
    account?: PrimitiveOverrideProps<TextFieldProps>;
    name?: PrimitiveOverrideProps<TextFieldProps>;
    abn?: PrimitiveOverrideProps<TextFieldProps>;
    phone?: PrimitiveOverrideProps<TextFieldProps>;
    mobile?: PrimitiveOverrideProps<TextFieldProps>;
    email?: PrimitiveOverrideProps<TextFieldProps>;
} & EscapeHatchProps;
export declare type BrokerageCreateFormProps = React.PropsWithChildren<{
    overrides?: BrokerageCreateFormOverridesProps | undefined | null;
} & {
    clearOnSuccess?: boolean;
    onSubmit?: (fields: BrokerageCreateFormInputValues) => BrokerageCreateFormInputValues;
    onSuccess?: (fields: BrokerageCreateFormInputValues) => void;
    onError?: (fields: BrokerageCreateFormInputValues, errorMessage: string) => void;
    onChange?: (fields: BrokerageCreateFormInputValues) => BrokerageCreateFormInputValues;
    onValidate?: BrokerageCreateFormValidationValues;
} & React.CSSProperties>;
export default function BrokerageCreateForm(props: BrokerageCreateFormProps): React.ReactElement;
