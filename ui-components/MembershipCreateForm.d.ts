import * as React from "react";
import { GridProps, SelectFieldProps, TextFieldProps } from "@aws-amplify/ui-react";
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
export declare type MembershipCreateFormInputValues = {
    membershipId?: string;
    name?: string;
    priceAUD?: number;
    credits?: number;
};
export declare type MembershipCreateFormValidationValues = {
    membershipId?: ValidationFunction<string>;
    name?: ValidationFunction<string>;
    priceAUD?: ValidationFunction<number>;
    credits?: ValidationFunction<number>;
};
export declare type PrimitiveOverrideProps<T> = Partial<T> & React.DOMAttributes<HTMLDivElement>;
export declare type MembershipCreateFormOverridesProps = {
    MembershipCreateFormGrid?: PrimitiveOverrideProps<GridProps>;
    membershipId?: PrimitiveOverrideProps<TextFieldProps>;
    name?: PrimitiveOverrideProps<SelectFieldProps>;
    priceAUD?: PrimitiveOverrideProps<TextFieldProps>;
    credits?: PrimitiveOverrideProps<TextFieldProps>;
} & EscapeHatchProps;
export declare type MembershipCreateFormProps = React.PropsWithChildren<{
    overrides?: MembershipCreateFormOverridesProps | undefined | null;
} & {
    clearOnSuccess?: boolean;
    onSubmit?: (fields: MembershipCreateFormInputValues) => MembershipCreateFormInputValues;
    onSuccess?: (fields: MembershipCreateFormInputValues) => void;
    onError?: (fields: MembershipCreateFormInputValues, errorMessage: string) => void;
    onChange?: (fields: MembershipCreateFormInputValues) => MembershipCreateFormInputValues;
    onValidate?: MembershipCreateFormValidationValues;
} & React.CSSProperties>;
export default function MembershipCreateForm(props: MembershipCreateFormProps): React.ReactElement;
