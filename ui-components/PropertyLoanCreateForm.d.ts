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
export declare type PropertyLoanCreateFormInputValues = {
    propertyLoanId?: string;
};
export declare type PropertyLoanCreateFormValidationValues = {
    propertyLoanId?: ValidationFunction<string>;
};
export declare type PrimitiveOverrideProps<T> = Partial<T> & React.DOMAttributes<HTMLDivElement>;
export declare type PropertyLoanCreateFormOverridesProps = {
    PropertyLoanCreateFormGrid?: PrimitiveOverrideProps<GridProps>;
    propertyLoanId?: PrimitiveOverrideProps<TextFieldProps>;
} & EscapeHatchProps;
export declare type PropertyLoanCreateFormProps = React.PropsWithChildren<{
    overrides?: PropertyLoanCreateFormOverridesProps | undefined | null;
} & {
    clearOnSuccess?: boolean;
    onSubmit?: (fields: PropertyLoanCreateFormInputValues) => PropertyLoanCreateFormInputValues;
    onSuccess?: (fields: PropertyLoanCreateFormInputValues) => void;
    onError?: (fields: PropertyLoanCreateFormInputValues, errorMessage: string) => void;
    onChange?: (fields: PropertyLoanCreateFormInputValues) => PropertyLoanCreateFormInputValues;
    onValidate?: PropertyLoanCreateFormValidationValues;
} & React.CSSProperties>;
export default function PropertyLoanCreateForm(props: PropertyLoanCreateFormProps): React.ReactElement;
