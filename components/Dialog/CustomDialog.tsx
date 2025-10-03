import React from "react";
import {Dialog} from 'primereact/dialog';
import {Image} from "primereact/image";


const Template = ({visible, setVisible, children, title}: any) => {

    const headerElement = (
        <div className="inline-flex align-items-center justify-content-center gap-2">
            <Image src={`/layout/images/next1.png`} width="60px" height={'60px'} alt="logo"/>
            <span className="font-bold white-space-nowrap text-md mt-2">{title}</span>
        </div>
    );

    return (
        <div className="flex justify-content-center">
            <Dialog visible={visible} modal header={headerElement}
                    style={{width: '35rem'}}
                    onHide={() => setVisible(false)}>
                {children}
            </Dialog>
        </div>
    )
}
export default Template