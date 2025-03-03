import * as React from "react";
import { GridProps, TextFieldProps } from "@aws-amplify/ui-react";
import { RentalExpense } from "./graphql/types";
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
export declare type RentalExpenseUpdateFormInputValues = {
    rentalExpenseId?: string;
    expense?: string;
    amount?: number;
    frequency?: string;
};
export declare type RentalExpenseUpdateFormValidationValues = {
    rentalExpenseId?: ValidationFunction<string>;
    expense?: ValidationFunction<string>;
    amount?: ValidationFunction<number>;
    frequency?: ValidationFunction<string>;
};
export declare type PrimitiveOverrideProps<T> = Partial<T> & React.DOMAttributes<HTMLDivElement>;
export declare type RentalExpenseUpdateFormOverridesProps = {
    RentalExpenseUpdateFormGrid?: PrimitiveOverrideProps<GridProps>;
    rentalExpenseId?: PrimitiveOverrideProps<TextFieldProps>;
    expense?: PrimitiveOverrideProps<TextFieldProps>;
    amount?: PrimitiveOverrideProps<TextFieldProps>;
    frequency?: PrimitiveOverrideProps<TextFieldProps>;
} & EscapeHatchProps;
export declare type RentalExpenseUpdateFormProps = React.PropsWithChildren<{
    overrides?: RentalExpenseUpdateFormOverridesProps | undefined | null;
} & {
    rentalExpenseId?: string;
    rentalExpense?: RentalExpense;
    onSubmit?: (fields: RentalExpenseUpdateFormInputValues) => RentalExpenseUpdateFormInputValues;
    onSuccess?: (fields: RentalExpenseUpdateFormInputValues) => void;
    onError?: (fields: RentalExpenseUpdateFormInputValues, errorMessage: string) => void;
    onChange?: (fields: RentalExpenseUpdateFormInputValues) => RentalExpenseUpdateFormInputValues;
    onValidate?: RentalExpenseUpdateFormValidationValues;
} & React.CSSProperties>;
export default function RentalExpenseUpdateForm(props: RentalExpenseUpdateFormProps): React.ReactElement;
