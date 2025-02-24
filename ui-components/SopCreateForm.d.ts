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
export declare type SopCreateFormInputValues = {
    sopId?: string;
    name?: string;
    abn?: string;
    status?: string;
    type?: string;
};
export declare type SopCreateFormValidationValues = {
    sopId?: ValidationFunction<string>;
    name?: ValidationFunction<string>;
    abn?: ValidationFunction<string>;
    status?: ValidationFunction<string>;
    type?: ValidationFunction<string>;
};
export declare type PrimitiveOverrideProps<T> = Partial<T> & React.DOMAttributes<HTMLDivElement>;
export declare type SopCreateFormOverridesProps = {
    SopCreateFormGrid?: PrimitiveOverrideProps<GridProps>;
    sopId?: PrimitiveOverrideProps<TextFieldProps>;
    name?: PrimitiveOverrideProps<TextFieldProps>;
    abn?: PrimitiveOverrideProps<TextFieldProps>;
    status?: PrimitiveOverrideProps<TextFieldProps>;
    type?: PrimitiveOverrideProps<TextFieldProps>;
} & EscapeHatchProps;
export declare type SopCreateFormProps = React.PropsWithChildren<{
    overrides?: SopCreateFormOverridesProps | undefined | null;
} & {
    clearOnSuccess?: boolean;
    onSubmit?: (fields: SopCreateFormInputValues) => SopCreateFormInputValues;
    onSuccess?: (fields: SopCreateFormInputValues) => void;
    onError?: (fields: SopCreateFormInputValues, errorMessage: string) => void;
    onChange?: (fields: SopCreateFormInputValues) => SopCreateFormInputValues;
    onValidate?: SopCreateFormValidationValues;
} & React.CSSProperties>;
export default function SopCreateForm(props: SopCreateFormProps): React.ReactElement;
