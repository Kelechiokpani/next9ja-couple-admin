import { Image } from 'primereact/image';
import {Button} from "primereact/button";
import React from "react";

const PhotoDisplay =({file, onRemove}:any)=>{
    if (!file || !Array.isArray(file)) {
        return null;
    }

    return (
        <div>
            <div className="surface-card ">
                <div className="grid surface-card pr-4 border-round border-300 border-1">
                    {file.map((fileObj, index) => {
                        const { name, lastModified, size, type } = fileObj;
                        const lastModifiedDate = new Date(lastModified).toLocaleDateString();
                        const fileSize = size < 1024 * 1024 ? (size / 1024).toFixed(2) + ' KB' : (size / (1024 * 1024)).toFixed(2) + ' MB';
                        const fileUrl = URL.createObjectURL(fileObj);

                        return (
                            <div key={index} className="col-12 md:col-12 lg:col-12 mb-0 mt-3 ">
                                <div className="p-2 flex flex-wrap">
                                    <div className="relative mb-1">
                                        <Image src={fileUrl} alt={name} width="150" height="70" preview />
                                    </div>
                                    <div className="flex justify-content-between align-items-center ml-6">
                                        <span className="text-600 font-bold text-sm mr-4">{name}</span>
                                        <span className="text-600 font-bold text-sm mr-4 border-round bg-orange-200 p-2">{fileSize}</span>
                                        <span className="text-600 font-bold text-sm mr-4">{lastModifiedDate}</span>

                                        <Button
                                            className="bg-transparent text-orange-600 text-sm w-2rem h-2rem border-circle cursor-pointer"
                                            icon="pi pi-times"
                                            aria-controls="popup_menu_right" aria-haspopup
                                            onClick={() => onRemove(index)}
                                        />
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

        </div>
    )
}


export default PhotoDisplay