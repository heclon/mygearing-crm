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
export declare type LegalEntityCreateFormInputValues = {
    legalEntityId?: string;
    name?: string;
    abn?: string;
    status?: string;
    type?: string;
    phone?: string;
    mobile?: string;
    email?: string;
};
export declare type LegalEntityCreateFormValidationValues = {
    legalEntityId?: ValidationFunction<string>;
    name?: ValidationFunction<string>;
    abn?: ValidationFunction<string>;
    status?: ValidationFunction<string>;
    type?: ValidationFunction<string>;
    phone?: ValidationFunction<string>;
    mobile?: ValidationFunction<string>;
    email?: ValidationFunction<string>;
};
export declare type PrimitiveOverrideProps<T> = Partial<T> & React.DOMAttributes<HTMLDivElement>;
export declare type LegalEntityCreateFormOverridesProps = {
    LegalEntityCreateFormGrid?: PrimitiveOverrideProps<GridProps>;
    legalEntityId?: PrimitiveOverrideProps<TextFieldProps>;
    name?: PrimitiveOverrideProps<TextFieldProps>;
    abn?: PrimitiveOverrideProps<TextFieldProps>;
    status?: PrimitiveOverrideProps<TextFieldProps>;
    type?: PrimitiveOverrideProps<TextFieldProps>;
    phone?: PrimitiveOverrideProps<TextFieldProps>;
    mobile?: PrimitiveOverrideProps<TextFieldProps>;
    email?: PrimitiveOverrideProps<TextFieldProps>;
} & EscapeHatchProps;
export declare type LegalEntityCreateFormProps = React.PropsWithChildren<{
    overrides?: LegalEntityCreateFormOverridesProps | undefined | null;
} & {
    clearOnSuccess?: boolean;
    onSubmit?: (fields: LegalEntityCreateFormInputValues) => LegalEntityCreateFormInputValues;
    onSuccess?: (fields: LegalEntityCreateFormInputValues) => void;
    onError?: (fields: LegalEntityCreateFormInputValues, errorMessage: string) => void;
    onChange?: (fields: LegalEntityCreateFormInputValues) => LegalEntityCreateFormInputValues;
    onValidate?: LegalEntityCreateFormValidationValues;
} & React.CSSProperties>;
export default function LegalEntityCreateForm(props: LegalEntityCreateFormProps): React.ReactElement;
