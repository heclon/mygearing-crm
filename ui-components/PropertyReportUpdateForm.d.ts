import * as React from "react";
import { GridProps, TextFieldProps } from "@aws-amplify/ui-react";
import { PropertyReport } from "./graphql/types";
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
export declare type PropertyReportUpdateFormInputValues = {
    propertyReportId?: string;
};
export declare type PropertyReportUpdateFormValidationValues = {
    propertyReportId?: ValidationFunction<string>;
};
export declare type PrimitiveOverrideProps<T> = Partial<T> & React.DOMAttributes<HTMLDivElement>;
export declare type PropertyReportUpdateFormOverridesProps = {
    PropertyReportUpdateFormGrid?: PrimitiveOverrideProps<GridProps>;
    propertyReportId?: PrimitiveOverrideProps<TextFieldProps>;
} & EscapeHatchProps;
export declare type PropertyReportUpdateFormProps = React.PropsWithChildren<{
    overrides?: PropertyReportUpdateFormOverridesProps | undefined | null;
} & {
    propertyReportId?: string;
    propertyReport?: PropertyReport;
    onSubmit?: (fields: PropertyReportUpdateFormInputValues) => PropertyReportUpdateFormInputValues;
    onSuccess?: (fields: PropertyReportUpdateFormInputValues) => void;
    onError?: (fields: PropertyReportUpdateFormInputValues, errorMessage: string) => void;
    onChange?: (fields: PropertyReportUpdateFormInputValues) => PropertyReportUpdateFormInputValues;
    onValidate?: PropertyReportUpdateFormValidationValues;
} & React.CSSProperties>;
export default function PropertyReportUpdateForm(props: PropertyReportUpdateFormProps): React.ReactElement;
