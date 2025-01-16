import * as React from "react";
import { GridProps, TextFieldProps } from "@aws-amplify/ui-react";
import { Lender } from "./graphql/types";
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
export declare type LenderUpdateFormInputValues = {
    lenderId?: string;
    account?: string;
    name?: string;
    abn?: string;
    email?: string;
    phone?: string;
    address?: string;
};
export declare type LenderUpdateFormValidationValues = {
    lenderId?: ValidationFunction<string>;
    account?: ValidationFunction<string>;
    name?: ValidationFunction<string>;
    abn?: ValidationFunction<string>;
    email?: ValidationFunction<string>;
    phone?: ValidationFunction<string>;
    address?: ValidationFunction<string>;
};
export declare type PrimitiveOverrideProps<T> = Partial<T> & React.DOMAttributes<HTMLDivElement>;
export declare type LenderUpdateFormOverridesProps = {
    LenderUpdateFormGrid?: PrimitiveOverrideProps<GridProps>;
    lenderId?: PrimitiveOverrideProps<TextFieldProps>;
    account?: PrimitiveOverrideProps<TextFieldProps>;
    name?: PrimitiveOverrideProps<TextFieldProps>;
    abn?: PrimitiveOverrideProps<TextFieldProps>;
    email?: PrimitiveOverrideProps<TextFieldProps>;
    phone?: PrimitiveOverrideProps<TextFieldProps>;
    address?: PrimitiveOverrideProps<TextFieldProps>;
} & EscapeHatchProps;
export declare type LenderUpdateFormProps = React.PropsWithChildren<{
    overrides?: LenderUpdateFormOverridesProps | undefined | null;
} & {
    lenderId?: string;
    lender?: Lender;
    onSubmit?: (fields: LenderUpdateFormInputValues) => LenderUpdateFormInputValues;
    onSuccess?: (fields: LenderUpdateFormInputValues) => void;
    onError?: (fields: LenderUpdateFormInputValues, errorMessage: string) => void;
    onChange?: (fields: LenderUpdateFormInputValues) => LenderUpdateFormInputValues;
    onValidate?: LenderUpdateFormValidationValues;
} & React.CSSProperties>;
export default function LenderUpdateForm(props: LenderUpdateFormProps): React.ReactElement;
