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
export declare type AgentCreateFormInputValues = {
    agentId?: string;
    fullName?: string;
    phone?: string;
    mobile?: string;
    email?: string;
    photo?: string;
};
export declare type AgentCreateFormValidationValues = {
    agentId?: ValidationFunction<string>;
    fullName?: ValidationFunction<string>;
    phone?: ValidationFunction<string>;
    mobile?: ValidationFunction<string>;
    email?: ValidationFunction<string>;
    photo?: ValidationFunction<string>;
};
export declare type PrimitiveOverrideProps<T> = Partial<T> & React.DOMAttributes<HTMLDivElement>;
export declare type AgentCreateFormOverridesProps = {
    AgentCreateFormGrid?: PrimitiveOverrideProps<GridProps>;
    agentId?: PrimitiveOverrideProps<TextFieldProps>;
    fullName?: PrimitiveOverrideProps<TextFieldProps>;
    phone?: PrimitiveOverrideProps<TextFieldProps>;
    mobile?: PrimitiveOverrideProps<TextFieldProps>;
    email?: PrimitiveOverrideProps<TextFieldProps>;
    photo?: PrimitiveOverrideProps<TextFieldProps>;
} & EscapeHatchProps;
export declare type AgentCreateFormProps = React.PropsWithChildren<{
    overrides?: AgentCreateFormOverridesProps | undefined | null;
} & {
    clearOnSuccess?: boolean;
    onSubmit?: (fields: AgentCreateFormInputValues) => AgentCreateFormInputValues;
    onSuccess?: (fields: AgentCreateFormInputValues) => void;
    onError?: (fields: AgentCreateFormInputValues, errorMessage: string) => void;
    onChange?: (fields: AgentCreateFormInputValues) => AgentCreateFormInputValues;
    onValidate?: AgentCreateFormValidationValues;
} & React.CSSProperties>;
export default function AgentCreateForm(props: AgentCreateFormProps): React.ReactElement;
