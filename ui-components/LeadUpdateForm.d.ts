import * as React from "react";
import { GridProps, TextFieldProps } from "@aws-amplify/ui-react";
import { Lead } from "./graphql/types";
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
export declare type LeadUpdateFormInputValues = {
    leadId?: string;
    notes?: string;
    createdDate?: string;
};
export declare type LeadUpdateFormValidationValues = {
    leadId?: ValidationFunction<string>;
    notes?: ValidationFunction<string>;
    createdDate?: ValidationFunction<string>;
};
export declare type PrimitiveOverrideProps<T> = Partial<T> & React.DOMAttributes<HTMLDivElement>;
export declare type LeadUpdateFormOverridesProps = {
    LeadUpdateFormGrid?: PrimitiveOverrideProps<GridProps>;
    leadId?: PrimitiveOverrideProps<TextFieldProps>;
    notes?: PrimitiveOverrideProps<TextFieldProps>;
    createdDate?: PrimitiveOverrideProps<TextFieldProps>;
} & EscapeHatchProps;
export declare type LeadUpdateFormProps = React.PropsWithChildren<{
    overrides?: LeadUpdateFormOverridesProps | undefined | null;
} & {
    leadId?: string;
    lead?: Lead;
    onSubmit?: (fields: LeadUpdateFormInputValues) => LeadUpdateFormInputValues;
    onSuccess?: (fields: LeadUpdateFormInputValues) => void;
    onError?: (fields: LeadUpdateFormInputValues, errorMessage: string) => void;
    onChange?: (fields: LeadUpdateFormInputValues) => LeadUpdateFormInputValues;
    onValidate?: LeadUpdateFormValidationValues;
} & React.CSSProperties>;
export default function LeadUpdateForm(props: LeadUpdateFormProps): React.ReactElement;
