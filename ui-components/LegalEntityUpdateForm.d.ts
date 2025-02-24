import * as React from "react";
import { GridProps, TextFieldProps } from "@aws-amplify/ui-react";
import { LegalEntity } from "./graphql/types";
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
export declare type LegalEntityUpdateFormInputValues = {
    legalEntityId?: string;
    name?: string;
    abn?: string;
    status?: string;
    type?: string;
    phone?: string;
    mobile?: string;
    email?: string;
};
export declare type LegalEntityUpdateFormValidationValues = {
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
export declare type LegalEntityUpdateFormOverridesProps = {
    LegalEntityUpdateFormGrid?: PrimitiveOverrideProps<GridProps>;
    legalEntityId?: PrimitiveOverrideProps<TextFieldProps>;
    name?: PrimitiveOverrideProps<TextFieldProps>;
    abn?: PrimitiveOverrideProps<TextFieldProps>;
    status?: PrimitiveOverrideProps<TextFieldProps>;
    type?: PrimitiveOverrideProps<TextFieldProps>;
    phone?: PrimitiveOverrideProps<TextFieldProps>;
    mobile?: PrimitiveOverrideProps<TextFieldProps>;
    email?: PrimitiveOverrideProps<TextFieldProps>;
} & EscapeHatchProps;
export declare type LegalEntityUpdateFormProps = React.PropsWithChildren<{
    overrides?: LegalEntityUpdateFormOverridesProps | undefined | null;
} & {
    legalEntityId?: string;
    legalEntity?: LegalEntity;
    onSubmit?: (fields: LegalEntityUpdateFormInputValues) => LegalEntityUpdateFormInputValues;
    onSuccess?: (fields: LegalEntityUpdateFormInputValues) => void;
    onError?: (fields: LegalEntityUpdateFormInputValues, errorMessage: string) => void;
    onChange?: (fields: LegalEntityUpdateFormInputValues) => LegalEntityUpdateFormInputValues;
    onValidate?: LegalEntityUpdateFormValidationValues;
} & React.CSSProperties>;
export default function LegalEntityUpdateForm(props: LegalEntityUpdateFormProps): React.ReactElement;
