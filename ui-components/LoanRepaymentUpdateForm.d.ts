import * as React from "react";
import { GridProps, TextFieldProps } from "@aws-amplify/ui-react";
import { LoanRepayment } from "./graphql/types";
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
export declare type LoanRepaymentUpdateFormInputValues = {
    loanRepaymentId?: string;
    interestOnly?: number;
    principalPlusInterest?: number;
    monthlyPayment?: number;
    interest?: number;
};
export declare type LoanRepaymentUpdateFormValidationValues = {
    loanRepaymentId?: ValidationFunction<string>;
    interestOnly?: ValidationFunction<number>;
    principalPlusInterest?: ValidationFunction<number>;
    monthlyPayment?: ValidationFunction<number>;
    interest?: ValidationFunction<number>;
};
export declare type PrimitiveOverrideProps<T> = Partial<T> & React.DOMAttributes<HTMLDivElement>;
export declare type LoanRepaymentUpdateFormOverridesProps = {
    LoanRepaymentUpdateFormGrid?: PrimitiveOverrideProps<GridProps>;
    loanRepaymentId?: PrimitiveOverrideProps<TextFieldProps>;
    interestOnly?: PrimitiveOverrideProps<TextFieldProps>;
    principalPlusInterest?: PrimitiveOverrideProps<TextFieldProps>;
    monthlyPayment?: PrimitiveOverrideProps<TextFieldProps>;
    interest?: PrimitiveOverrideProps<TextFieldProps>;
} & EscapeHatchProps;
export declare type LoanRepaymentUpdateFormProps = React.PropsWithChildren<{
    overrides?: LoanRepaymentUpdateFormOverridesProps | undefined | null;
} & {
    loanRepaymentId?: string;
    loanRepayment?: LoanRepayment;
    onSubmit?: (fields: LoanRepaymentUpdateFormInputValues) => LoanRepaymentUpdateFormInputValues;
    onSuccess?: (fields: LoanRepaymentUpdateFormInputValues) => void;
    onError?: (fields: LoanRepaymentUpdateFormInputValues, errorMessage: string) => void;
    onChange?: (fields: LoanRepaymentUpdateFormInputValues) => LoanRepaymentUpdateFormInputValues;
    onValidate?: LoanRepaymentUpdateFormValidationValues;
} & React.CSSProperties>;
export default function LoanRepaymentUpdateForm(props: LoanRepaymentUpdateFormProps): React.ReactElement;
