import * as React from "react";
import { GridProps, TextFieldProps } from "@aws-amplify/ui-react";
import { Agent } from "./graphql/types";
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
export declare type AgentUpdateFormInputValues = {
    agentId?: string;
    fullName?: string;
    phone?: string;
    mobile?: string;
    email?: string;
    photo?: string;
};
export declare type AgentUpdateFormValidationValues = {
    agentId?: ValidationFunction<string>;
    fullName?: ValidationFunction<string>;
    phone?: ValidationFunction<string>;
    mobile?: ValidationFunction<string>;
    email?: ValidationFunction<string>;
    photo?: ValidationFunction<string>;
};
export declare type PrimitiveOverrideProps<T> = Partial<T> & React.DOMAttributes<HTMLDivElement>;
export declare type AgentUpdateFormOverridesProps = {
    AgentUpdateFormGrid?: PrimitiveOverrideProps<GridProps>;
    agentId?: PrimitiveOverrideProps<TextFieldProps>;
    fullName?: PrimitiveOverrideProps<TextFieldProps>;
    phone?: PrimitiveOverrideProps<TextFieldProps>;
    mobile?: PrimitiveOverrideProps<TextFieldProps>;
    email?: PrimitiveOverrideProps<TextFieldProps>;
    photo?: PrimitiveOverrideProps<TextFieldProps>;
} & EscapeHatchProps;
export declare type AgentUpdateFormProps = React.PropsWithChildren<{
    overrides?: AgentUpdateFormOverridesProps | undefined | null;
} & {
    agentId?: string;
    agent?: Agent;
    onSubmit?: (fields: AgentUpdateFormInputValues) => AgentUpdateFormInputValues;
    onSuccess?: (fields: AgentUpdateFormInputValues) => void;
    onError?: (fields: AgentUpdateFormInputValues, errorMessage: string) => void;
    onChange?: (fields: AgentUpdateFormInputValues) => AgentUpdateFormInputValues;
    onValidate?: AgentUpdateFormValidationValues;
} & React.CSSProperties>;
export default function AgentUpdateForm(props: AgentUpdateFormProps): React.ReactElement;
