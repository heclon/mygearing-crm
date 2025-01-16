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
export declare type LeadCreateFormInputValues = {
    leadId?: string;
    notes?: string;
    createdDate?: string;
};
export declare type LeadCreateFormValidationValues = {
    leadId?: ValidationFunction<string>;
    notes?: ValidationFunction<string>;
    createdDate?: ValidationFunction<string>;
};
export declare type PrimitiveOverrideProps<T> = Partial<T> & React.DOMAttributes<HTMLDivElement>;
export declare type LeadCreateFormOverridesProps = {
    LeadCreateFormGrid?: PrimitiveOverrideProps<GridProps>;
    leadId?: PrimitiveOverrideProps<TextFieldProps>;
    notes?: PrimitiveOverrideProps<TextFieldProps>;
    createdDate?: PrimitiveOverrideProps<TextFieldProps>;
} & EscapeHatchProps;
export declare type LeadCreateFormProps = React.PropsWithChildren<{
    overrides?: LeadCreateFormOverridesProps | undefined | null;
} & {
    clearOnSuccess?: boolean;
    onSubmit?: (fields: LeadCreateFormInputValues) => LeadCreateFormInputValues;
    onSuccess?: (fields: LeadCreateFormInputValues) => void;
    onError?: (fields: LeadCreateFormInputValues, errorMessage: string) => void;
    onChange?: (fields: LeadCreateFormInputValues) => LeadCreateFormInputValues;
    onValidate?: LeadCreateFormValidationValues;
} & React.CSSProperties>;
export default function LeadCreateForm(props: LeadCreateFormProps): React.ReactElement;
