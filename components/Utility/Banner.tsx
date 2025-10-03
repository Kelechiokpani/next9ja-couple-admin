

const Banner = ({season}:any)=>{

    return(
        <div>
            <div
                className="mb-2 border-none  flex justify-content-center md:justify-content-end bg-no-repeat bg-cover md:bg-contain"
                style={{backgroundImage: 'url("/layout/images/next2.png")',}}
            >
                <div className="p-4 border-round"
                     style={{
                         backgroundColor: "rgba(255,255,255,0.8)",
                         backdropFilter: "blur(5px)",
                     }}>
                    <div className=" font-bold text-900 text-4xl">{season?.getSeasonById?.title} (
                        <span className="font-normal text-900 text-md line-height-3">
                            {season?.getSeasonById?.slug}
                        </span>)</div>
                    <div className="mt-3 mb-5 text-900 font-medium line-height-3">
                        {season?.getSeasonById?.description}
                    </div>

                </div>
            </div>

        </div>
    )
}

export default Banner