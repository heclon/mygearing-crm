import * as React from "react";
import { GridProps, TextFieldProps } from "@aws-amplify/ui-react";
import { InvestmentPlan } from "./graphql/types";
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
export declare type InvestmentPlanUpdateFormInputValues = {
    investmentPlanId?: string;
    notes?: string;
};
export declare type InvestmentPlanUpdateFormValidationValues = {
    investmentPlanId?: ValidationFunction<string>;
    notes?: ValidationFunction<string>;
};
export declare type PrimitiveOverrideProps<T> = Partial<T> & React.DOMAttributes<HTMLDivElement>;
export declare type InvestmentPlanUpdateFormOverridesProps = {
    InvestmentPlanUpdateFormGrid?: PrimitiveOverrideProps<GridProps>;
    investmentPlanId?: PrimitiveOverrideProps<TextFieldProps>;
    notes?: PrimitiveOverrideProps<TextFieldProps>;
} & EscapeHatchProps;
export declare type InvestmentPlanUpdateFormProps = React.PropsWithChildren<{
    overrides?: InvestmentPlanUpdateFormOverridesProps | undefined | null;
} & {
    investmentPlanId?: string;
    investmentPlan?: InvestmentPlan;
    onSubmit?: (fields: InvestmentPlanUpdateFormInputValues) => InvestmentPlanUpdateFormInputValues;
    onSuccess?: (fields: InvestmentPlanUpdateFormInputValues) => void;
    onError?: (fields: InvestmentPlanUpdateFormInputValues, errorMessage: string) => void;
    onChange?: (fields: InvestmentPlanUpdateFormInputValues) => InvestmentPlanUpdateFormInputValues;
    onValidate?: InvestmentPlanUpdateFormValidationValues;
} & React.CSSProperties>;
export default function InvestmentPlanUpdateForm(props: InvestmentPlanUpdateFormProps): React.ReactElement;
