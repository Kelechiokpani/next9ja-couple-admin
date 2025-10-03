import React, {useState} from "react";
import axios, {AxiosError, AxiosProgressEvent, AxiosResponse} from "axios";

interface Fields {
    [key: string]: string;
}

interface PresignedData {
    url: string;
    fields: Fields;
}

interface IUploader {
    onCompleted?: (res: AxiosResponse) => void;
    onError?: (error: AxiosError) => void;
}

const defaults = {
    onCompleted: (res: AxiosResponse) => {
    },
    onError: (error: AxiosError) => {
    },
}

const useUploader = ({onCompleted, onError}: IUploader = defaults) => {
    const [error, setError] = useState<AxiosResponse | AxiosError>();
    const [uploadPercentage, setUploadPercentage] = useState(0); // State for Upload Progress
    const [loading, setLoading] = useState(false)

    const handleReset = () => {
        setError(undefined)
        setUploadPercentage(0)
    }

    const upload = async (data: Record<string, any>, file: File | null) => {
        let formData = new FormData();
        const formatted = {
            url: data.url,
            fields: data.fields
        }

        Object.keys(formatted.fields).forEach((key) => {
            formData.append(key, formatted.fields[key]);
        });

        if (file) {
            formData.append("file", file);
        }
        try {
            setLoading(true)
            const result = await axios({
                method: "post",
                url: data.url,
                data: formData,
                withCredentials: true,
                headers: {
                    "Content-Type": "multipart/form-data",
                },
                onUploadProgress: (progressEvent: AxiosProgressEvent) => {
                    const total: number = progressEvent.total || 0;
                    const percentCompleted = Math.round(
                        (progressEvent.loaded * 100) / total
                    );
                    setUploadPercentage(percentCompleted);
                },
            })
            onCompleted?.(result.data);
            setUploadPercentage(0)

        } catch (error: AxiosError | any) {
            setError?.(error.response);
            onError?.(error.response);
            console.log(error, "upload error")
        } finally {
            setLoading(false)
        }
    };
    return {uploadPercentage, upload, handleReset, error, loading};
};

export default useUploader

