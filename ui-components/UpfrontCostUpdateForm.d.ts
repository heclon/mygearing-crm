import * as React from "react";
import { GridProps, TextFieldProps } from "@aws-amplify/ui-react";
import { UpfrontCost } from "./graphql/types";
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
export declare type UpfrontCostUpdateFormInputValues = {
    upfrontCostId?: string;
    deposit?: number;
    stampDuty?: number;
    conveyancing?: number;
    engagementFee?: number;
    strataReport?: number;
    petsAndBuildingReport?: number;
    adjustment?: string;
};
export declare type UpfrontCostUpdateFormValidationValues = {
    upfrontCostId?: ValidationFunction<string>;
    deposit?: ValidationFunction<number>;
    stampDuty?: ValidationFunction<number>;
    conveyancing?: ValidationFunction<number>;
    engagementFee?: ValidationFunction<number>;
    strataReport?: ValidationFunction<number>;
    petsAndBuildingReport?: ValidationFunction<number>;
    adjustment?: ValidationFunction<string>;
};
export declare type PrimitiveOverrideProps<T> = Partial<T> & React.DOMAttributes<HTMLDivElement>;
export declare type UpfrontCostUpdateFormOverridesProps = {
    UpfrontCostUpdateFormGrid?: PrimitiveOverrideProps<GridProps>;
    upfrontCostId?: PrimitiveOverrideProps<TextFieldProps>;
    deposit?: PrimitiveOverrideProps<TextFieldProps>;
    stampDuty?: PrimitiveOverrideProps<TextFieldProps>;
    conveyancing?: PrimitiveOverrideProps<TextFieldProps>;
    engagementFee?: PrimitiveOverrideProps<TextFieldProps>;
    strataReport?: PrimitiveOverrideProps<TextFieldProps>;
    petsAndBuildingReport?: PrimitiveOverrideProps<TextFieldProps>;
    adjustment?: PrimitiveOverrideProps<TextFieldProps>;
} & EscapeHatchProps;
export declare type UpfrontCostUpdateFormProps = React.PropsWithChildren<{
    overrides?: UpfrontCostUpdateFormOverridesProps | undefined | null;
} & {
    upfrontCostId?: string;
    upfrontCost?: UpfrontCost;
    onSubmit?: (fields: UpfrontCostUpdateFormInputValues) => UpfrontCostUpdateFormInputValues;
    onSuccess?: (fields: UpfrontCostUpdateFormInputValues) => void;
    onError?: (fields: UpfrontCostUpdateFormInputValues, errorMessage: string) => void;
    onChange?: (fields: UpfrontCostUpdateFormInputValues) => UpfrontCostUpdateFormInputValues;
    onValidate?: UpfrontCostUpdateFormValidationValues;
} & React.CSSProperties>;
export default function UpfrontCostUpdateForm(props: UpfrontCostUpdateFormProps): React.ReactElement;
