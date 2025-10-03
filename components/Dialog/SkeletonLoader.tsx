import {Column} from "primereact/column";
import {Skeleton} from "primereact/skeleton";
import {DataTable} from "primereact/datatable";

export const TableLoading = () => {
    const items: any = Array.from({length: 5}, (v, i) => i);

    const bodyTemplate = () => {
        return <Skeleton/>
    }
    return (
        <div className=' p-4 '>
            <DataTable value={items} className="p-datatable-striped">
                <Column field="code" style={{width: '25%'}} body={bodyTemplate}></Column>
                <Column field="name" style={{width: '25%'}} body={bodyTemplate}></Column>
                <Column field="category" style={{width: '25%'}} body={bodyTemplate}></Column>
                <Column field="quantity" style={{width: '25%'}} body={bodyTemplate}></Column>
            </DataTable>
        </div>
    )
}



export const  CardSkeleton = ( )=>{

    return(
        <div className="flex gap-7">
            <Skeleton width="100%" height="150px"></Skeleton>
            <Skeleton width="100%" height="150px"></Skeleton>

        </div>
    )
}