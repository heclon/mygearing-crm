import * as React from "react";
import { GridProps, TextFieldProps } from "@aws-amplify/ui-react";
import { Assignment } from "./graphql/types";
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
export declare type AssignmentUpdateFormInputValues = {
    assignmentId?: string;
};
export declare type AssignmentUpdateFormValidationValues = {
    assignmentId?: ValidationFunction<string>;
};
export declare type PrimitiveOverrideProps<T> = Partial<T> & React.DOMAttributes<HTMLDivElement>;
export declare type AssignmentUpdateFormOverridesProps = {
    AssignmentUpdateFormGrid?: PrimitiveOverrideProps<GridProps>;
    assignmentId?: PrimitiveOverrideProps<TextFieldProps>;
} & EscapeHatchProps;
export declare type AssignmentUpdateFormProps = React.PropsWithChildren<{
    overrides?: AssignmentUpdateFormOverridesProps | undefined | null;
} & {
    assignmentId?: string;
    assignment?: Assignment;
    onSubmit?: (fields: AssignmentUpdateFormInputValues) => AssignmentUpdateFormInputValues;
    onSuccess?: (fields: AssignmentUpdateFormInputValues) => void;
    onError?: (fields: AssignmentUpdateFormInputValues, errorMessage: string) => void;
    onChange?: (fields: AssignmentUpdateFormInputValues) => AssignmentUpdateFormInputValues;
    onValidate?: AssignmentUpdateFormValidationValues;
} & React.CSSProperties>;
export default function AssignmentUpdateForm(props: AssignmentUpdateFormProps): React.ReactElement;
