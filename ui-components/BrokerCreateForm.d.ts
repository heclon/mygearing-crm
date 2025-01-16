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
export declare type BrokerCreateFormInputValues = {
    brokerId?: string;
    name?: string;
    abn?: string;
    phone?: string;
    mobile?: string;
    email?: string;
};
export declare type BrokerCreateFormValidationValues = {
    brokerId?: ValidationFunction<string>;
    name?: ValidationFunction<string>;
    abn?: ValidationFunction<string>;
    phone?: ValidationFunction<string>;
    mobile?: ValidationFunction<string>;
    email?: ValidationFunction<string>;
};
export declare type PrimitiveOverrideProps<T> = Partial<T> & React.DOMAttributes<HTMLDivElement>;
export declare type BrokerCreateFormOverridesProps = {
    BrokerCreateFormGrid?: PrimitiveOverrideProps<GridProps>;
    brokerId?: PrimitiveOverrideProps<TextFieldProps>;
    name?: PrimitiveOverrideProps<TextFieldProps>;
    abn?: PrimitiveOverrideProps<TextFieldProps>;
    phone?: PrimitiveOverrideProps<TextFieldProps>;
    mobile?: PrimitiveOverrideProps<TextFieldProps>;
    email?: PrimitiveOverrideProps<TextFieldProps>;
} & EscapeHatchProps;
export declare type BrokerCreateFormProps = React.PropsWithChildren<{
    overrides?: BrokerCreateFormOverridesProps | undefined | null;
} & {
    clearOnSuccess?: boolean;
    onSubmit?: (fields: BrokerCreateFormInputValues) => BrokerCreateFormInputValues;
    onSuccess?: (fields: BrokerCreateFormInputValues) => void;
    onError?: (fields: BrokerCreateFormInputValues, errorMessage: string) => void;
    onChange?: (fields: BrokerCreateFormInputValues) => BrokerCreateFormInputValues;
    onValidate?: BrokerCreateFormValidationValues;
} & React.CSSProperties>;
export default function BrokerCreateForm(props: BrokerCreateFormProps): React.ReactElement;
