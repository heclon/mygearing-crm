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
export declare type PropertyReportCreateFormInputValues = {
    propertyReportId?: string;
};
export declare type PropertyReportCreateFormValidationValues = {
    propertyReportId?: ValidationFunction<string>;
};
export declare type PrimitiveOverrideProps<T> = Partial<T> & React.DOMAttributes<HTMLDivElement>;
export declare type PropertyReportCreateFormOverridesProps = {
    PropertyReportCreateFormGrid?: PrimitiveOverrideProps<GridProps>;
    propertyReportId?: PrimitiveOverrideProps<TextFieldProps>;
} & EscapeHatchProps;
export declare type PropertyReportCreateFormProps = React.PropsWithChildren<{
    overrides?: PropertyReportCreateFormOverridesProps | undefined | null;
} & {
    clearOnSuccess?: boolean;
    onSubmit?: (fields: PropertyReportCreateFormInputValues) => PropertyReportCreateFormInputValues;
    onSuccess?: (fields: PropertyReportCreateFormInputValues) => void;
    onError?: (fields: PropertyReportCreateFormInputValues, errorMessage: string) => void;
    onChange?: (fields: PropertyReportCreateFormInputValues) => PropertyReportCreateFormInputValues;
    onValidate?: PropertyReportCreateFormValidationValues;
} & React.CSSProperties>;
export default function PropertyReportCreateForm(props: PropertyReportCreateFormProps): React.ReactElement;
