import * as React from "react";
import { GridProps, TextFieldProps } from "@aws-amplify/ui-react";
import { Asset } from "./graphql/types";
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
export declare type AssetUpdateFormInputValues = {
    assetId?: string;
    type?: string;
    description?: string;
    value?: number;
    notes?: string;
    percentageYearlyAppreciation?: number;
};
export declare type AssetUpdateFormValidationValues = {
    assetId?: ValidationFunction<string>;
    type?: ValidationFunction<string>;
    description?: ValidationFunction<string>;
    value?: ValidationFunction<number>;
    notes?: ValidationFunction<string>;
    percentageYearlyAppreciation?: ValidationFunction<number>;
};
export declare type PrimitiveOverrideProps<T> = Partial<T> & React.DOMAttributes<HTMLDivElement>;
export declare type AssetUpdateFormOverridesProps = {
    AssetUpdateFormGrid?: PrimitiveOverrideProps<GridProps>;
    assetId?: PrimitiveOverrideProps<TextFieldProps>;
    type?: PrimitiveOverrideProps<TextFieldProps>;
    description?: PrimitiveOverrideProps<TextFieldProps>;
    value?: PrimitiveOverrideProps<TextFieldProps>;
    notes?: PrimitiveOverrideProps<TextFieldProps>;
    percentageYearlyAppreciation?: PrimitiveOverrideProps<TextFieldProps>;
} & EscapeHatchProps;
export declare type AssetUpdateFormProps = React.PropsWithChildren<{
    overrides?: AssetUpdateFormOverridesProps | undefined | null;
} & {
    assetId?: string;
    asset?: Asset;
    onSubmit?: (fields: AssetUpdateFormInputValues) => AssetUpdateFormInputValues;
    onSuccess?: (fields: AssetUpdateFormInputValues) => void;
    onError?: (fields: AssetUpdateFormInputValues, errorMessage: string) => void;
    onChange?: (fields: AssetUpdateFormInputValues) => AssetUpdateFormInputValues;
    onValidate?: AssetUpdateFormValidationValues;
} & React.CSSProperties>;
export default function AssetUpdateForm(props: AssetUpdateFormProps): React.ReactElement;
