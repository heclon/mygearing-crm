import * as React from "react";
import {
  GridProps,
  SelectFieldProps,
  TextFieldProps,
} from "@aws-amplify/ui-react";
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
export declare type ValidationFunction<T> = (
  value: T,
  validationResponse: ValidationResponse,
) => ValidationResponse | Promise<ValidationResponse>;
export declare type AccountCreateFormInputValues = {
  accountId?: string;
  abn?: string;
  name?: string;
  accountType?: string;
  email?: string;
  phone?: string;
  mobile?: string;
  accountType?: string;
  remainingCredits?: number;
};
export declare type AccountCreateFormValidationValues = {
  accountId?: ValidationFunction<string>;
  abn?: ValidationFunction<string>;
  name?: ValidationFunction<string>;
  email?: ValidationFunction<string>;
  phone?: ValidationFunction<string>;
  mobile?: ValidationFunction<string>;
  accountType?: ValidationFunction<string>;
  remainingCredits?: ValidationFunction<number>;
};
export declare type PrimitiveOverrideProps<T> = Partial<T> &
  React.DOMAttributes<HTMLDivElement>;
export declare type AccountCreateFormOverridesProps = {
  AccountCreateFormGrid?: PrimitiveOverrideProps<GridProps>;
  accountId?: PrimitiveOverrideProps<TextFieldProps>;
  abn?: PrimitiveOverrideProps<TextFieldProps>;
  name?: PrimitiveOverrideProps<TextFieldProps>;
  email?: PrimitiveOverrideProps<TextFieldProps>;
  phone?: PrimitiveOverrideProps<TextFieldProps>;
  mobile?: PrimitiveOverrideProps<TextFieldProps>;
  accountType?: PrimitiveOverrideProps<SelectFieldProps>;
  remainingCredits?: PrimitiveOverrideProps<TextFieldProps>;
} & EscapeHatchProps;
export declare type AccountCreateFormProps = React.PropsWithChildren<
  {
    overrides?: AccountCreateFormOverridesProps | undefined | null;
  } & {
    clearOnSuccess?: boolean;
    onSubmit?: (
      fields: AccountCreateFormInputValues,
    ) => AccountCreateFormInputValues;
    onSuccess?: (fields: AccountCreateFormInputValues) => void;
    onError?: (
      fields: AccountCreateFormInputValues,
      errorMessage: string,
    ) => void;
    onChange?: (
      fields: AccountCreateFormInputValues,
    ) => AccountCreateFormInputValues;
    onValidate?: AccountCreateFormValidationValues;
  } & React.CSSProperties
>;
export default function AccountCreateForm(
  props: AccountCreateFormProps,
): React.ReactElement;
