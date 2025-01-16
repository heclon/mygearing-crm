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
export declare type LoanCreateFormInputValues = {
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
export declare type LoanCreateFormValidationValues = {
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
export declare type LoanCreateFormOverridesProps = {
    LoanCreateFormGrid?: PrimitiveOverrideProps<GridProps>;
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
export declare type LoanCreateFormProps = React.PropsWithChildren<{
    overrides?: LoanCreateFormOverridesProps | undefined | null;
} & {
    clearOnSuccess?: boolean;
    onSubmit?: (fields: LoanCreateFormInputValues) => LoanCreateFormInputValues;
    onSuccess?: (fields: LoanCreateFormInputValues) => void;
    onError?: (fields: LoanCreateFormInputValues, errorMessage: string) => void;
    onChange?: (fields: LoanCreateFormInputValues) => LoanCreateFormInputValues;
    onValidate?: LoanCreateFormValidationValues;
} & React.CSSProperties>;
export default function LoanCreateForm(props: LoanCreateFormProps): React.ReactElement;
