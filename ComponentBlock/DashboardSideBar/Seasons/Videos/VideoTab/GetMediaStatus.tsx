import {ProgressBar} from "primereact/progressbar";
import React, {useState, useRef} from "react";
import {gql, useLazyQuery, useQuery} from "@apollo/client";
import {Dropdown} from "primereact/dropdown";



export const GET_MEDIA_STATUS = gql`
    query GetMediaStatus($type: IMediaType!, $mediaId: ID!) {
        GetMediaStatus(type: $type, mediaId: $mediaId) {
            name
            progress
            quality
        }
    }
`


const sortOptions = [
    {name: 'High', value: 'high'},
    {name: 'Medium', value: 'medium'},
    {name: 'Low', value: 'low'},
];


const GetMediaStatus =({mediaId, poll}:{mediaId:string, poll: boolean})=>{
const [title, setTitle] = useState('')
const [quality, setQuality] = useState('medium')
const [value, setValue] = useState<number>(0);
    const interval = useRef<number | null>(null);


    const {data, loading}: any = useQuery(GET_MEDIA_STATUS, {
        // fetchPolicy: 'cache-and-network',
        fetchPolicy: 'network-only',
        pollInterval:poll && 12,  variables: {mediaId: mediaId, type: quality},
        onCompleted: (data) => {
            const progress = data?.GetMediaStatus?.progress;
            setValue(progress);
        },
    })


    const handleDropdownChange = (e) => {
        const selectedType = e.value;
        setQuality(selectedType)
        setTitle(selectedType)
   };


    return(
        <div className="mt-0 grid">

            <div className="field mb-4 col-12 md:col-6">
                <div className="mb-0 mt-0">
                    <p className="font-bold">video Progress</p>
                    {/*<ProgressBar value={data?.GetMediaStatus?.progress || 0}></ProgressBar>*/}
                    <ProgressBar value={value}/>
                </div>
                <div className=" mt-3">
                    <p className="font-bold">video Quality: <span
                        className="mb-0 text-blue-600 font-bold ml-2"> {data?.GetMediaStatus?.quality}</span>
                    </p>
                </div>
            </div>


            <div className="field mb-4 col-12 md:col-6">
            <label htmlFor="avatar" className="font-bold">Video Quality Type</label>
                <Dropdown
                    options={sortOptions}
                    id="type"
                    name="type"
                    className='p-0  w-full '
                    optionLabel="name"
                    onChange={handleDropdownChange}
                    placeholder={title || "video type"}
                />
            </div>
        </div>
    )
}


export default GetMediaStatus