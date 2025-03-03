import * as React from "react";
import { GridProps, TextFieldProps } from "@aws-amplify/ui-react";
import { Broker } from "./graphql/types";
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
export declare type BrokerUpdateFormInputValues = {
    brokerId?: string;
    name?: string;
    abn?: string;
    phone?: string;
    mobile?: string;
    email?: string;
};
export declare type BrokerUpdateFormValidationValues = {
    brokerId?: ValidationFunction<string>;
    name?: ValidationFunction<string>;
    abn?: ValidationFunction<string>;
    phone?: ValidationFunction<string>;
    mobile?: ValidationFunction<string>;
    email?: ValidationFunction<string>;
};
export declare type PrimitiveOverrideProps<T> = Partial<T> & React.DOMAttributes<HTMLDivElement>;
export declare type BrokerUpdateFormOverridesProps = {
    BrokerUpdateFormGrid?: PrimitiveOverrideProps<GridProps>;
    brokerId?: PrimitiveOverrideProps<TextFieldProps>;
    name?: PrimitiveOverrideProps<TextFieldProps>;
    abn?: PrimitiveOverrideProps<TextFieldProps>;
    phone?: PrimitiveOverrideProps<TextFieldProps>;
    mobile?: PrimitiveOverrideProps<TextFieldProps>;
    email?: PrimitiveOverrideProps<TextFieldProps>;
} & EscapeHatchProps;
export declare type BrokerUpdateFormProps = React.PropsWithChildren<{
    overrides?: BrokerUpdateFormOverridesProps | undefined | null;
} & {
    brokerId?: string;
    broker?: Broker;
    onSubmit?: (fields: BrokerUpdateFormInputValues) => BrokerUpdateFormInputValues;
    onSuccess?: (fields: BrokerUpdateFormInputValues) => void;
    onError?: (fields: BrokerUpdateFormInputValues, errorMessage: string) => void;
    onChange?: (fields: BrokerUpdateFormInputValues) => BrokerUpdateFormInputValues;
    onValidate?: BrokerUpdateFormValidationValues;
} & React.CSSProperties>;
export default function BrokerUpdateForm(props: BrokerUpdateFormProps): React.ReactElement;
