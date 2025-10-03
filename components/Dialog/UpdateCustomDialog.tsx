import React from "react";
import {Dialog} from 'primereact/dialog';
import {Image} from "primereact/image";


const UpdateTemplate = ({visible, setVisible, children, title}: any) => {

    const headerElement = (
        <div className="inline-flex align-items-center justify-content-center gap-2">
            <Image src={`/layout/images/logo.png`} width="50px" height={'30px'} alt="logo"/>
            <span className="font-bold white-space-nowrap text-md mt-2">{title}</span>
        </div>
    );

    return (
        <div className="flex justify-content-center">

            <Dialog visible={visible} modal header={headerElement} style={{width: '35rem'}}
                    onHide={() => setVisible(false)}>
                {children}
            </Dialog>
        </div>
    )
}
export default UpdateTemplate