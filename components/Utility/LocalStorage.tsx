
export const EXPIRY_TIME = 60 * 60 * 1000;


export const setExpiryItem = (key: string, value: any, expiresAt: number) => {
    const data = { value, expiresAt };
    localStorage.setItem(key, JSON.stringify(data));
};



export const getExpiryItem = (key: string) => {
    const dataStr = localStorage.getItem(key);
    if (dataStr) {
        const data = JSON.parse(dataStr);
        if (data.expiresAt > Date.now()) {
            return data.value;
        } else {
            localStorage.removeItem(key);
        }
    }
    return null;
};


// Generic handler function for form field changes

export const handleFieldChange = (formik: any, field: string, isArray: boolean = false) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    localStorage.removeItem('formData');
    const value = isArray
        ? event.target.value.split(',')?.map(option => option.trim())
        : event.target.value;
        formik.setFieldValue(field, value);
    // Save updated form data to localStorage with the defined expiration time
    const expiresAt = Date.now() + EXPIRY_TIME;
    setExpiryItem('formData', formik.values, expiresAt);
};





export const handleCustom = (
    formik: any,
    field: string
) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    formik.setFieldValue(field, event?.target?.value);

    // Save updated form data to localStorage with the defined expiration time
    const expiresAt = Date.now() + EXPIRY_TIME;
    setExpiryItem("seasonFormData", formik?.values, expiresAt);
};