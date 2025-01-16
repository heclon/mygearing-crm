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
export declare type InvestmentPlanCreateFormInputValues = {
    investmentPlanId?: string;
    notes?: string;
};
export declare type InvestmentPlanCreateFormValidationValues = {
    investmentPlanId?: ValidationFunction<string>;
    notes?: ValidationFunction<string>;
};
export declare type PrimitiveOverrideProps<T> = Partial<T> & React.DOMAttributes<HTMLDivElement>;
export declare type InvestmentPlanCreateFormOverridesProps = {
    InvestmentPlanCreateFormGrid?: PrimitiveOverrideProps<GridProps>;
    investmentPlanId?: PrimitiveOverrideProps<TextFieldProps>;
    notes?: PrimitiveOverrideProps<TextFieldProps>;
} & EscapeHatchProps;
export declare type InvestmentPlanCreateFormProps = React.PropsWithChildren<{
    overrides?: InvestmentPlanCreateFormOverridesProps | undefined | null;
} & {
    clearOnSuccess?: boolean;
    onSubmit?: (fields: InvestmentPlanCreateFormInputValues) => InvestmentPlanCreateFormInputValues;
    onSuccess?: (fields: InvestmentPlanCreateFormInputValues) => void;
    onError?: (fields: InvestmentPlanCreateFormInputValues, errorMessage: string) => void;
    onChange?: (fields: InvestmentPlanCreateFormInputValues) => InvestmentPlanCreateFormInputValues;
    onValidate?: InvestmentPlanCreateFormValidationValues;
} & React.CSSProperties>;
export default function InvestmentPlanCreateForm(props: InvestmentPlanCreateFormProps): React.ReactElement;
