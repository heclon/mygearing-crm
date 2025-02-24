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
export declare type LoanRepaymentCreateFormInputValues = {
    loanRepaymentId?: string;
    interestOnly?: number;
    principalPlusInterest?: number;
    monthlyPayment?: number;
    interest?: number;
};
export declare type LoanRepaymentCreateFormValidationValues = {
    loanRepaymentId?: ValidationFunction<string>;
    interestOnly?: ValidationFunction<number>;
    principalPlusInterest?: ValidationFunction<number>;
    monthlyPayment?: ValidationFunction<number>;
    interest?: ValidationFunction<number>;
};
export declare type PrimitiveOverrideProps<T> = Partial<T> & React.DOMAttributes<HTMLDivElement>;
export declare type LoanRepaymentCreateFormOverridesProps = {
    LoanRepaymentCreateFormGrid?: PrimitiveOverrideProps<GridProps>;
    loanRepaymentId?: PrimitiveOverrideProps<TextFieldProps>;
    interestOnly?: PrimitiveOverrideProps<TextFieldProps>;
    principalPlusInterest?: PrimitiveOverrideProps<TextFieldProps>;
    monthlyPayment?: PrimitiveOverrideProps<TextFieldProps>;
    interest?: PrimitiveOverrideProps<TextFieldProps>;
} & EscapeHatchProps;
export declare type LoanRepaymentCreateFormProps = React.PropsWithChildren<{
    overrides?: LoanRepaymentCreateFormOverridesProps | undefined | null;
} & {
    clearOnSuccess?: boolean;
    onSubmit?: (fields: LoanRepaymentCreateFormInputValues) => LoanRepaymentCreateFormInputValues;
    onSuccess?: (fields: LoanRepaymentCreateFormInputValues) => void;
    onError?: (fields: LoanRepaymentCreateFormInputValues, errorMessage: string) => void;
    onChange?: (fields: LoanRepaymentCreateFormInputValues) => LoanRepaymentCreateFormInputValues;
    onValidate?: LoanRepaymentCreateFormValidationValues;
} & React.CSSProperties>;
export default function LoanRepaymentCreateForm(props: LoanRepaymentCreateFormProps): React.ReactElement;
