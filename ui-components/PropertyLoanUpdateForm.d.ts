import * as React from "react";
import { GridProps, TextFieldProps } from "@aws-amplify/ui-react";
import { PropertyLoan } from "./graphql/types";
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
export declare type PropertyLoanUpdateFormInputValues = {
    propertyLoanId?: string;
};
export declare type PropertyLoanUpdateFormValidationValues = {
    propertyLoanId?: ValidationFunction<string>;
};
export declare type PrimitiveOverrideProps<T> = Partial<T> & React.DOMAttributes<HTMLDivElement>;
export declare type PropertyLoanUpdateFormOverridesProps = {
    PropertyLoanUpdateFormGrid?: PrimitiveOverrideProps<GridProps>;
    propertyLoanId?: PrimitiveOverrideProps<TextFieldProps>;
} & EscapeHatchProps;
export declare type PropertyLoanUpdateFormProps = React.PropsWithChildren<{
    overrides?: PropertyLoanUpdateFormOverridesProps | undefined | null;
} & {
    propertyLoanId?: string;
    propertyLoan?: PropertyLoan;
    onSubmit?: (fields: PropertyLoanUpdateFormInputValues) => PropertyLoanUpdateFormInputValues;
    onSuccess?: (fields: PropertyLoanUpdateFormInputValues) => void;
    onError?: (fields: PropertyLoanUpdateFormInputValues, errorMessage: string) => void;
    onChange?: (fields: PropertyLoanUpdateFormInputValues) => PropertyLoanUpdateFormInputValues;
    onValidate?: PropertyLoanUpdateFormValidationValues;
} & React.CSSProperties>;
export default function PropertyLoanUpdateForm(props: PropertyLoanUpdateFormProps): React.ReactElement;
