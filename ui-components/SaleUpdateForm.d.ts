import * as React from "react";
import { GridProps, TextFieldProps } from "@aws-amplify/ui-react";
import { Sale } from "./graphql/types";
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
export declare type SaleUpdateFormInputValues = {
    saleId?: string;
    notes?: string;
    soldOnDate?: string;
    saleValue?: number;
};
export declare type SaleUpdateFormValidationValues = {
    saleId?: ValidationFunction<string>;
    notes?: ValidationFunction<string>;
    soldOnDate?: ValidationFunction<string>;
    saleValue?: ValidationFunction<number>;
};
export declare type PrimitiveOverrideProps<T> = Partial<T> & React.DOMAttributes<HTMLDivElement>;
export declare type SaleUpdateFormOverridesProps = {
    SaleUpdateFormGrid?: PrimitiveOverrideProps<GridProps>;
    saleId?: PrimitiveOverrideProps<TextFieldProps>;
    notes?: PrimitiveOverrideProps<TextFieldProps>;
    soldOnDate?: PrimitiveOverrideProps<TextFieldProps>;
    saleValue?: PrimitiveOverrideProps<TextFieldProps>;
} & EscapeHatchProps;
export declare type SaleUpdateFormProps = React.PropsWithChildren<{
    overrides?: SaleUpdateFormOverridesProps | undefined | null;
} & {
    saleId?: string;
    sale?: Sale;
    onSubmit?: (fields: SaleUpdateFormInputValues) => SaleUpdateFormInputValues;
    onSuccess?: (fields: SaleUpdateFormInputValues) => void;
    onError?: (fields: SaleUpdateFormInputValues, errorMessage: string) => void;
    onChange?: (fields: SaleUpdateFormInputValues) => SaleUpdateFormInputValues;
    onValidate?: SaleUpdateFormValidationValues;
} & React.CSSProperties>;
export default function SaleUpdateForm(props: SaleUpdateFormProps): React.ReactElement;
