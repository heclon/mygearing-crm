import * as React from "react";
import { GridProps, TextFieldProps } from "@aws-amplify/ui-react";
import { Loan } from "./graphql/types";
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
export declare type LoanUpdateFormInputValues = {
    loanId?: string;
    value?: number;
    floatingInterestRate?: number;
    fixedInterestRate?: number;
    monthlyPayment?: number;
    years?: number;
    lmi?: number;
    type?: string;
    fixedInterestRateExpiration?: string;
    cashInjection?: number;
};
export declare type LoanUpdateFormValidationValues = {
    loanId?: ValidationFunction<string>;
    value?: ValidationFunction<number>;
    floatingInterestRate?: ValidationFunction<number>;
    fixedInterestRate?: ValidationFunction<number>;
    monthlyPayment?: ValidationFunction<number>;
    years?: ValidationFunction<number>;
    lmi?: ValidationFunction<number>;
    type?: ValidationFunction<string>;
    fixedInterestRateExpiration?: ValidationFunction<string>;
    cashInjection?: ValidationFunction<number>;
};
export declare type PrimitiveOverrideProps<T> = Partial<T> & React.DOMAttributes<HTMLDivElement>;
export declare type LoanUpdateFormOverridesProps = {
    LoanUpdateFormGrid?: PrimitiveOverrideProps<GridProps>;
    loanId?: PrimitiveOverrideProps<TextFieldProps>;
    value?: PrimitiveOverrideProps<TextFieldProps>;
    floatingInterestRate?: PrimitiveOverrideProps<TextFieldProps>;
    fixedInterestRate?: PrimitiveOverrideProps<TextFieldProps>;
    monthlyPayment?: PrimitiveOverrideProps<TextFieldProps>;
    years?: PrimitiveOverrideProps<TextFieldProps>;
    lmi?: PrimitiveOverrideProps<TextFieldProps>;
    type?: PrimitiveOverrideProps<TextFieldProps>;
    fixedInterestRateExpiration?: PrimitiveOverrideProps<TextFieldProps>;
    cashInjection?: PrimitiveOverrideProps<TextFieldProps>;
} & EscapeHatchProps;
export declare type LoanUpdateFormProps = React.PropsWithChildren<{
    overrides?: LoanUpdateFormOverridesProps | undefined | null;
} & {
    loanId?: string;
    loan?: Loan;
    onSubmit?: (fields: LoanUpdateFormInputValues) => LoanUpdateFormInputValues;
    onSuccess?: (fields: LoanUpdateFormInputValues) => void;
    onError?: (fields: LoanUpdateFormInputValues, errorMessage: string) => void;
    onChange?: (fields: LoanUpdateFormInputValues) => LoanUpdateFormInputValues;
    onValidate?: LoanUpdateFormValidationValues;
} & React.CSSProperties>;
export default function LoanUpdateForm(props: LoanUpdateFormProps): React.ReactElement;
