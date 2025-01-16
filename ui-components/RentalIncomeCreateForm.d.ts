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
export declare type RentalIncomeCreateFormInputValues = {
    rentalIncomeId?: string;
    grossIncome?: number;
    netIncome?: number;
    fee?: number;
};
export declare type RentalIncomeCreateFormValidationValues = {
    rentalIncomeId?: ValidationFunction<string>;
    grossIncome?: ValidationFunction<number>;
    netIncome?: ValidationFunction<number>;
    fee?: ValidationFunction<number>;
};
export declare type PrimitiveOverrideProps<T> = Partial<T> & React.DOMAttributes<HTMLDivElement>;
export declare type RentalIncomeCreateFormOverridesProps = {
    RentalIncomeCreateFormGrid?: PrimitiveOverrideProps<GridProps>;
    rentalIncomeId?: PrimitiveOverrideProps<TextFieldProps>;
    grossIncome?: PrimitiveOverrideProps<TextFieldProps>;
    netIncome?: PrimitiveOverrideProps<TextFieldProps>;
    fee?: PrimitiveOverrideProps<TextFieldProps>;
} & EscapeHatchProps;
export declare type RentalIncomeCreateFormProps = React.PropsWithChildren<{
    overrides?: RentalIncomeCreateFormOverridesProps | undefined | null;
} & {
    clearOnSuccess?: boolean;
    onSubmit?: (fields: RentalIncomeCreateFormInputValues) => RentalIncomeCreateFormInputValues;
    onSuccess?: (fields: RentalIncomeCreateFormInputValues) => void;
    onError?: (fields: RentalIncomeCreateFormInputValues, errorMessage: string) => void;
    onChange?: (fields: RentalIncomeCreateFormInputValues) => RentalIncomeCreateFormInputValues;
    onValidate?: RentalIncomeCreateFormValidationValues;
} & React.CSSProperties>;
export default function RentalIncomeCreateForm(props: RentalIncomeCreateFormProps): React.ReactElement;
