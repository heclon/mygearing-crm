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
export declare type SaleCreateFormInputValues = {
    saleId?: string;
    notes?: string;
    soldOnDate?: string;
    saleValue?: number;
};
export declare type SaleCreateFormValidationValues = {
    saleId?: ValidationFunction<string>;
    notes?: ValidationFunction<string>;
    soldOnDate?: ValidationFunction<string>;
    saleValue?: ValidationFunction<number>;
};
export declare type PrimitiveOverrideProps<T> = Partial<T> & React.DOMAttributes<HTMLDivElement>;
export declare type SaleCreateFormOverridesProps = {
    SaleCreateFormGrid?: PrimitiveOverrideProps<GridProps>;
    saleId?: PrimitiveOverrideProps<TextFieldProps>;
    notes?: PrimitiveOverrideProps<TextFieldProps>;
    soldOnDate?: PrimitiveOverrideProps<TextFieldProps>;
    saleValue?: PrimitiveOverrideProps<TextFieldProps>;
} & EscapeHatchProps;
export declare type SaleCreateFormProps = React.PropsWithChildren<{
    overrides?: SaleCreateFormOverridesProps | undefined | null;
} & {
    clearOnSuccess?: boolean;
    onSubmit?: (fields: SaleCreateFormInputValues) => SaleCreateFormInputValues;
    onSuccess?: (fields: SaleCreateFormInputValues) => void;
    onError?: (fields: SaleCreateFormInputValues, errorMessage: string) => void;
    onChange?: (fields: SaleCreateFormInputValues) => SaleCreateFormInputValues;
    onValidate?: SaleCreateFormValidationValues;
} & React.CSSProperties>;
export default function SaleCreateForm(props: SaleCreateFormProps): React.ReactElement;
