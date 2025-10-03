import { Image } from 'primereact/image';

const PhotoDisplay =({imageSrc}:any)=>{
    return (
        <div>
            <div className="surface-card ">
                <div className=" font-medium text-2xl mb-2 ml-5">House Mate Photos</div>
                <div className="grid surface-card pr-4">
                    {imageSrc && (
                        imageSrc?.split(',').map((url:any, index:number) => (
                     <div key={url} className="col-12 md:col-6 lg:col-4 mb-0">
                        <div className="p-2">
                            <div className="p-4border-round">
                                <div className="relative mb-1 ">
                                     <Image src={url as any} alt="Arc"  width="280" height="150" preview />
                                </div>
                                <div className="flex justify-content-between align-items-center">
                                    <span className="text-900 font-bold text-sm">Photo {index + 1}</span>
                                </div>

                            </div>
                        </div>
                     </div>
                        ))
                    )}
                </div>
            </div>

        </div>
    )
}


export default PhotoDisplay