import * as React from "react";
import { GridProps, TextFieldProps } from "@aws-amplify/ui-react";
import { Sop } from "./graphql/types";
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
export declare type SopUpdateFormInputValues = {
    sopId?: string;
    name?: string;
    abn?: string;
    status?: string;
    type?: string;
};
export declare type SopUpdateFormValidationValues = {
    sopId?: ValidationFunction<string>;
    name?: ValidationFunction<string>;
    abn?: ValidationFunction<string>;
    status?: ValidationFunction<string>;
    type?: ValidationFunction<string>;
};
export declare type PrimitiveOverrideProps<T> = Partial<T> & React.DOMAttributes<HTMLDivElement>;
export declare type SopUpdateFormOverridesProps = {
    SopUpdateFormGrid?: PrimitiveOverrideProps<GridProps>;
    sopId?: PrimitiveOverrideProps<TextFieldProps>;
    name?: PrimitiveOverrideProps<TextFieldProps>;
    abn?: PrimitiveOverrideProps<TextFieldProps>;
    status?: PrimitiveOverrideProps<TextFieldProps>;
    type?: PrimitiveOverrideProps<TextFieldProps>;
} & EscapeHatchProps;
export declare type SopUpdateFormProps = React.PropsWithChildren<{
    overrides?: SopUpdateFormOverridesProps | undefined | null;
} & {
    sopId?: string;
    sop?: Sop;
    onSubmit?: (fields: SopUpdateFormInputValues) => SopUpdateFormInputValues;
    onSuccess?: (fields: SopUpdateFormInputValues) => void;
    onError?: (fields: SopUpdateFormInputValues, errorMessage: string) => void;
    onChange?: (fields: SopUpdateFormInputValues) => SopUpdateFormInputValues;
    onValidate?: SopUpdateFormValidationValues;
} & React.CSSProperties>;
export default function SopUpdateForm(props: SopUpdateFormProps): React.ReactElement;
