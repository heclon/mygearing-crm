import * as React from "react";
import { GridProps, TextFieldProps } from "@aws-amplify/ui-react";
import { RentalIncome } from "./graphql/types";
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
export declare type RentalIncomeUpdateFormInputValues = {
    rentalIncomeId?: string;
    grossIncome?: number;
    netIncome?: number;
    fee?: number;
};
export declare type RentalIncomeUpdateFormValidationValues = {
    rentalIncomeId?: ValidationFunction<string>;
    grossIncome?: ValidationFunction<number>;
    netIncome?: ValidationFunction<number>;
    fee?: ValidationFunction<number>;
};
export declare type PrimitiveOverrideProps<T> = Partial<T> & React.DOMAttributes<HTMLDivElement>;
export declare type RentalIncomeUpdateFormOverridesProps = {
    RentalIncomeUpdateFormGrid?: PrimitiveOverrideProps<GridProps>;
    rentalIncomeId?: PrimitiveOverrideProps<TextFieldProps>;
    grossIncome?: PrimitiveOverrideProps<TextFieldProps>;
    netIncome?: PrimitiveOverrideProps<TextFieldProps>;
    fee?: PrimitiveOverrideProps<TextFieldProps>;
} & EscapeHatchProps;
export declare type RentalIncomeUpdateFormProps = React.PropsWithChildren<{
    overrides?: RentalIncomeUpdateFormOverridesProps | undefined | null;
} & {
    rentalIncomeId?: string;
    rentalIncome?: RentalIncome;
    onSubmit?: (fields: RentalIncomeUpdateFormInputValues) => RentalIncomeUpdateFormInputValues;
    onSuccess?: (fields: RentalIncomeUpdateFormInputValues) => void;
    onError?: (fields: RentalIncomeUpdateFormInputValues, errorMessage: string) => void;
    onChange?: (fields: RentalIncomeUpdateFormInputValues) => RentalIncomeUpdateFormInputValues;
    onValidate?: RentalIncomeUpdateFormValidationValues;
} & React.CSSProperties>;
export default function RentalIncomeUpdateForm(props: RentalIncomeUpdateFormProps): React.ReactElement;
