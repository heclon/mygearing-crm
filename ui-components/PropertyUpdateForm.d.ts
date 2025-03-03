import * as React from "react";
import { GridProps, SelectFieldProps, SwitchFieldProps, TextFieldProps } from "@aws-amplify/ui-react";
import { Property } from "./graphql/types";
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
export declare type PropertyUpdateFormInputValues = {
    propertyId?: string;
    type?: string;
    address?: string;
    bedrooms?: number;
    bathrooms?: number;
    parking?: number;
    garage?: number;
    balcony?: boolean;
    airCon?: boolean;
    garden?: boolean;
    openLiving?: boolean;
    value?: number;
    sizeSquareMeters?: number;
};
export declare type PropertyUpdateFormValidationValues = {
    propertyId?: ValidationFunction<string>;
    type?: ValidationFunction<string>;
    address?: ValidationFunction<string>;
    bedrooms?: ValidationFunction<number>;
    bathrooms?: ValidationFunction<number>;
    parking?: ValidationFunction<number>;
    garage?: ValidationFunction<number>;
    balcony?: ValidationFunction<boolean>;
    airCon?: ValidationFunction<boolean>;
    garden?: ValidationFunction<boolean>;
    openLiving?: ValidationFunction<boolean>;
    value?: ValidationFunction<number>;
    sizeSquareMeters?: ValidationFunction<number>;
};
export declare type PrimitiveOverrideProps<T> = Partial<T> & React.DOMAttributes<HTMLDivElement>;
export declare type PropertyUpdateFormOverridesProps = {
    PropertyUpdateFormGrid?: PrimitiveOverrideProps<GridProps>;
    propertyId?: PrimitiveOverrideProps<TextFieldProps>;
    type?: PrimitiveOverrideProps<SelectFieldProps>;
    address?: PrimitiveOverrideProps<TextFieldProps>;
    bedrooms?: PrimitiveOverrideProps<TextFieldProps>;
    bathrooms?: PrimitiveOverrideProps<TextFieldProps>;
    parking?: PrimitiveOverrideProps<TextFieldProps>;
    garage?: PrimitiveOverrideProps<TextFieldProps>;
    balcony?: PrimitiveOverrideProps<SwitchFieldProps>;
    airCon?: PrimitiveOverrideProps<SwitchFieldProps>;
    garden?: PrimitiveOverrideProps<SwitchFieldProps>;
    openLiving?: PrimitiveOverrideProps<SwitchFieldProps>;
    value?: PrimitiveOverrideProps<TextFieldProps>;
    sizeSquareMeters?: PrimitiveOverrideProps<TextFieldProps>;
} & EscapeHatchProps;
export declare type PropertyUpdateFormProps = React.PropsWithChildren<{
    overrides?: PropertyUpdateFormOverridesProps | undefined | null;
} & {
    propertyId?: string;
    property?: Property;
    onSubmit?: (fields: PropertyUpdateFormInputValues) => PropertyUpdateFormInputValues;
    onSuccess?: (fields: PropertyUpdateFormInputValues) => void;
    onError?: (fields: PropertyUpdateFormInputValues, errorMessage: string) => void;
    onChange?: (fields: PropertyUpdateFormInputValues) => PropertyUpdateFormInputValues;
    onValidate?: PropertyUpdateFormValidationValues;
} & React.CSSProperties>;
export default function PropertyUpdateForm(props: PropertyUpdateFormProps): React.ReactElement;
