import * as React from "react";
import { GridProps, SelectFieldProps, TextFieldProps } from "@aws-amplify/ui-react";
import { Membership } from "./graphql/types";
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
export declare type MembershipUpdateFormInputValues = {
    membershipId?: string;
    name?: string;
    priceAUD?: number;
    credits?: number;
};
export declare type MembershipUpdateFormValidationValues = {
    membershipId?: ValidationFunction<string>;
    name?: ValidationFunction<string>;
    priceAUD?: ValidationFunction<number>;
    credits?: ValidationFunction<number>;
};
export declare type PrimitiveOverrideProps<T> = Partial<T> & React.DOMAttributes<HTMLDivElement>;
export declare type MembershipUpdateFormOverridesProps = {
    MembershipUpdateFormGrid?: PrimitiveOverrideProps<GridProps>;
    membershipId?: PrimitiveOverrideProps<TextFieldProps>;
    name?: PrimitiveOverrideProps<SelectFieldProps>;
    priceAUD?: PrimitiveOverrideProps<TextFieldProps>;
    credits?: PrimitiveOverrideProps<TextFieldProps>;
} & EscapeHatchProps;
export declare type MembershipUpdateFormProps = React.PropsWithChildren<{
    overrides?: MembershipUpdateFormOverridesProps | undefined | null;
} & {
    membershipId?: string;
    membership?: Membership;
    onSubmit?: (fields: MembershipUpdateFormInputValues) => MembershipUpdateFormInputValues;
    onSuccess?: (fields: MembershipUpdateFormInputValues) => void;
    onError?: (fields: MembershipUpdateFormInputValues, errorMessage: string) => void;
    onChange?: (fields: MembershipUpdateFormInputValues) => MembershipUpdateFormInputValues;
    onValidate?: MembershipUpdateFormValidationValues;
} & React.CSSProperties>;
export default function MembershipUpdateForm(props: MembershipUpdateFormProps): React.ReactElement;
