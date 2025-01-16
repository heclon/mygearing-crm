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
export declare type AssignmentCreateFormInputValues = {
    assignmentId?: string;
};
export declare type AssignmentCreateFormValidationValues = {
    assignmentId?: ValidationFunction<string>;
};
export declare type PrimitiveOverrideProps<T> = Partial<T> & React.DOMAttributes<HTMLDivElement>;
export declare type AssignmentCreateFormOverridesProps = {
    AssignmentCreateFormGrid?: PrimitiveOverrideProps<GridProps>;
    assignmentId?: PrimitiveOverrideProps<TextFieldProps>;
} & EscapeHatchProps;
export declare type AssignmentCreateFormProps = React.PropsWithChildren<{
    overrides?: AssignmentCreateFormOverridesProps | undefined | null;
} & {
    clearOnSuccess?: boolean;
    onSubmit?: (fields: AssignmentCreateFormInputValues) => AssignmentCreateFormInputValues;
    onSuccess?: (fields: AssignmentCreateFormInputValues) => void;
    onError?: (fields: AssignmentCreateFormInputValues, errorMessage: string) => void;
    onChange?: (fields: AssignmentCreateFormInputValues) => AssignmentCreateFormInputValues;
    onValidate?: AssignmentCreateFormValidationValues;
} & React.CSSProperties>;
export default function AssignmentCreateForm(props: AssignmentCreateFormProps): React.ReactElement;
