import * as React from "react";
import { GridProps, TextFieldProps } from "@aws-amplify/ui-react";
import { Brokerage } from "./graphql/types";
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
export declare type BrokerageUpdateFormInputValues = {
    brokerageId?: string;
    account?: string;
    name?: string;
    abn?: string;
    phone?: string;
    mobile?: string;
    email?: string;
};
export declare type BrokerageUpdateFormValidationValues = {
    brokerageId?: ValidationFunction<string>;
    account?: ValidationFunction<string>;
    name?: ValidationFunction<string>;
    abn?: ValidationFunction<string>;
    phone?: ValidationFunction<string>;
    mobile?: ValidationFunction<string>;
    email?: ValidationFunction<string>;
};
export declare type PrimitiveOverrideProps<T> = Partial<T> & React.DOMAttributes<HTMLDivElement>;
export declare type BrokerageUpdateFormOverridesProps = {
    BrokerageUpdateFormGrid?: PrimitiveOverrideProps<GridProps>;
    brokerageId?: PrimitiveOverrideProps<TextFieldProps>;
    account?: PrimitiveOverrideProps<TextFieldProps>;
    name?: PrimitiveOverrideProps<TextFieldProps>;
    abn?: PrimitiveOverrideProps<TextFieldProps>;
    phone?: PrimitiveOverrideProps<TextFieldProps>;
    mobile?: PrimitiveOverrideProps<TextFieldProps>;
    email?: PrimitiveOverrideProps<TextFieldProps>;
} & EscapeHatchProps;
export declare type BrokerageUpdateFormProps = React.PropsWithChildren<{
    overrides?: BrokerageUpdateFormOverridesProps | undefined | null;
} & {
    brokerageId?: string;
    brokerage?: Brokerage;
    onSubmit?: (fields: BrokerageUpdateFormInputValues) => BrokerageUpdateFormInputValues;
    onSuccess?: (fields: BrokerageUpdateFormInputValues) => void;
    onError?: (fields: BrokerageUpdateFormInputValues, errorMessage: string) => void;
    onChange?: (fields: BrokerageUpdateFormInputValues) => BrokerageUpdateFormInputValues;
    onValidate?: BrokerageUpdateFormValidationValues;
} & React.CSSProperties>;
export default function BrokerageUpdateForm(props: BrokerageUpdateFormProps): React.ReactElement;
