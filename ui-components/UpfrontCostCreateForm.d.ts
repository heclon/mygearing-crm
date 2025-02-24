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
export declare type UpfrontCostCreateFormInputValues = {
    upfrontCostId?: string;
    deposit?: number;
    stampDuty?: number;
    conveyancing?: number;
    engagementFee?: number;
    strataReport?: number;
    petsAndBuildingReport?: number;
    adjustment?: string;
};
export declare type UpfrontCostCreateFormValidationValues = {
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
export declare type UpfrontCostCreateFormOverridesProps = {
    UpfrontCostCreateFormGrid?: PrimitiveOverrideProps<GridProps>;
    upfrontCostId?: PrimitiveOverrideProps<TextFieldProps>;
    deposit?: PrimitiveOverrideProps<TextFieldProps>;
    stampDuty?: PrimitiveOverrideProps<TextFieldProps>;
    conveyancing?: PrimitiveOverrideProps<TextFieldProps>;
    engagementFee?: PrimitiveOverrideProps<TextFieldProps>;
    strataReport?: PrimitiveOverrideProps<TextFieldProps>;
    petsAndBuildingReport?: PrimitiveOverrideProps<TextFieldProps>;
    adjustment?: PrimitiveOverrideProps<TextFieldProps>;
} & EscapeHatchProps;
export declare type UpfrontCostCreateFormProps = React.PropsWithChildren<{
    overrides?: UpfrontCostCreateFormOverridesProps | undefined | null;
} & {
    clearOnSuccess?: boolean;
    onSubmit?: (fields: UpfrontCostCreateFormInputValues) => UpfrontCostCreateFormInputValues;
    onSuccess?: (fields: UpfrontCostCreateFormInputValues) => void;
    onError?: (fields: UpfrontCostCreateFormInputValues, errorMessage: string) => void;
    onChange?: (fields: UpfrontCostCreateFormInputValues) => UpfrontCostCreateFormInputValues;
    onValidate?: UpfrontCostCreateFormValidationValues;
} & React.CSSProperties>;
export default function UpfrontCostCreateForm(props: UpfrontCostCreateFormProps): React.ReactElement;
