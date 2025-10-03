import { useState, useRef } from 'react';
import { DocumentNode, MutationFunctionOptions, FetchResult } from '@apollo/client';

interface ToastRef {
    show: (options: { severity: string; summary: string; detail: string; life: number }) => void;
}

type MutationFunction<TData, TVariables> = (
    options: MutationFunctionOptions<TData, TVariables>
) => Promise<FetchResult<TData>>;

interface UseMutationWithChangeCheck<TData, TVariables> {
    (mutationFunction: MutationFunction<TData, TVariables>, options?: MutationOptions): [
        (variables: TVariables) => Promise<FetchResult<TData> | void>,
        { toast: React.MutableRefObject<ToastRef | null> }
    ];
}

interface MutationOptions {
    toast?: React.MutableRefObject<ToastRef | null>;
}

// @ts-ignore
const useMutationWithChangeCheck: UseMutationWithChangeCheck<any, any> = (
    mutationFunction,
    options = {}
) => {
    const [previousVariables, setPreviousVariables] = useState<any>(null);
    const [data, setData] = useState<FetchResult<any> | null>(null);

    const callMutation = async (variables: any) => {
        if (areVariablesEqual(variables, previousVariables)) {
            // Variables have not changed, show toast notification
            showToastNotification(options.toast);
            return;
        }

        try {
            const result = await mutationFunction({ variables });
            setPreviousVariables(variables);
            setData(result);
            return result;
        } catch (error) {
            console.error(error);
        }
    };

    const areVariablesEqual = (variables1: any, variables2: any) => {
        return JSON.stringify(variables1) === JSON.stringify(variables2);
    };

    const showToastNotification = (toastRef: React.MutableRefObject<ToastRef | null> | undefined) => {
        if (toastRef && toastRef.current) {
            toastRef.current.show({
                severity: 'warn',
                summary: 'Warning',
                detail: 'Please make changes before submitting again.',
                life: 5000,
            });
        }
    };

    return [callMutation, { toast: options.toast || null }];
};

export default useMutationWithChangeCheck;
