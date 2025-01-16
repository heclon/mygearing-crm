import * as React from "react";
import { GridProps, TextFieldProps } from "@aws-amplify/ui-react";
import { Developer } from "./graphql/types";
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
export declare type DeveloperUpdateFormInputValues = {
    developerId?: string;
    account?: string;
    name?: string;
    phone?: string;
    email?: string;
};
export declare type DeveloperUpdateFormValidationValues = {
    developerId?: ValidationFunction<string>;
    account?: ValidationFunction<string>;
    name?: ValidationFunction<string>;
    phone?: ValidationFunction<string>;
    email?: ValidationFunction<string>;
};
export declare type PrimitiveOverrideProps<T> = Partial<T> & React.DOMAttributes<HTMLDivElement>;
export declare type DeveloperUpdateFormOverridesProps = {
    DeveloperUpdateFormGrid?: PrimitiveOverrideProps<GridProps>;
    developerId?: PrimitiveOverrideProps<TextFieldProps>;
    account?: PrimitiveOverrideProps<TextFieldProps>;
    name?: PrimitiveOverrideProps<TextFieldProps>;
    phone?: PrimitiveOverrideProps<TextFieldProps>;
    email?: PrimitiveOverrideProps<TextFieldProps>;
} & EscapeHatchProps;
export declare type DeveloperUpdateFormProps = React.PropsWithChildren<{
    overrides?: DeveloperUpdateFormOverridesProps | undefined | null;
} & {
    developerId?: string;
    developer?: Developer;
    onSubmit?: (fields: DeveloperUpdateFormInputValues) => DeveloperUpdateFormInputValues;
    onSuccess?: (fields: DeveloperUpdateFormInputValues) => void;
    onError?: (fields: DeveloperUpdateFormInputValues, errorMessage: string) => void;
    onChange?: (fields: DeveloperUpdateFormInputValues) => DeveloperUpdateFormInputValues;
    onValidate?: DeveloperUpdateFormValidationValues;
} & React.CSSProperties>;
export default function DeveloperUpdateForm(props: DeveloperUpdateFormProps): React.ReactElement;
