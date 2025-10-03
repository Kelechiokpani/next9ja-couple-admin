import { useEffect, useRef } from 'react';

const useValueChangeChecker = (payload: any, updateDetails: any, toast: any) => {
    const prevValuesRef = useRef<any>({ title: updateDetails.title, description: updateDetails.description });

    useEffect(() => {
        if (payload.title === updateDetails.title && payload.description === updateDetails.description) {
            toast.current.show({
                severity: 'warn',
                summary: 'No Changes',
                detail: 'No changes were made to the data.',
                life: 3000,
            });
            return; // Exit the function early
        }

        // Update the previous values reference
        prevValuesRef.current.title = payload.title;
        prevValuesRef.current.description = payload.description;
    }, [payload, updateDetails, toast]);

};

export default useValueChangeChecker;
