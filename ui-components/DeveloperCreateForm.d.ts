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
export declare type DeveloperCreateFormInputValues = {
    developerId?: string;
    accountId?: string;
    name?: string;
    phone?: string;
    email?: string;
    website?: string;
};
export declare type DeveloperCreateFormValidationValues = {
    developerId?: ValidationFunction<string>;
    accountId?: ValidationFunction<string>;
    name?: ValidationFunction<string>;
    phone?: ValidationFunction<string>;
    email?: ValidationFunction<string>;
    website?: ValidationFunction<string>;
};
export declare type PrimitiveOverrideProps<T> = Partial<T> & React.DOMAttributes<HTMLDivElement>;
export declare type DeveloperCreateFormOverridesProps = {
    DeveloperCreateFormGrid?: PrimitiveOverrideProps<GridProps>;
    developerId?: PrimitiveOverrideProps<TextFieldProps>;
    accountId?: PrimitiveOverrideProps<TextFieldProps>;
    name?: PrimitiveOverrideProps<TextFieldProps>;
    phone?: PrimitiveOverrideProps<TextFieldProps>;
    email?: PrimitiveOverrideProps<TextFieldProps>;
    website?: PrimitiveOverrideProps<TextFieldProps>;
} & EscapeHatchProps;
export declare type DeveloperCreateFormProps = React.PropsWithChildren<{
    overrides?: DeveloperCreateFormOverridesProps | undefined | null;
} & {
    clearOnSuccess?: boolean;
    onSubmit?: (fields: DeveloperCreateFormInputValues) => DeveloperCreateFormInputValues;
    onSuccess?: (fields: DeveloperCreateFormInputValues) => void;
    onError?: (fields: DeveloperCreateFormInputValues, errorMessage: string) => void;
    onChange?: (fields: DeveloperCreateFormInputValues) => DeveloperCreateFormInputValues;
    onValidate?: DeveloperCreateFormValidationValues;
} & React.CSSProperties>;
export default function DeveloperCreateForm(props: DeveloperCreateFormProps): React.ReactElement;
