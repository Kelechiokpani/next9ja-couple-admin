
import React, {useState, useEffect, useRef} from 'react';
import { PickList } from 'primereact/picklist';
import {gql, useMutation, useQuery} from "@apollo/client";
import {GET_DEFAULT_PERMISSION, GET_PROFILE, GET_SEASON_HOUSEMATES} from "../../../components/GraphQl/Query";
import {CardSkeleton, TableLoading} from "../../../components/Dialog/SkeletonLoader";
import {InputTextarea} from "primereact/inputtextarea";
import {InputText} from "primereact/inputtext";
import {Button} from "primereact/button";
import {useFormik} from "formik";
import {Toast} from "primereact/toast";
import ErrorPage from "../../../components/Utility/ErrorPage";
import RoundSpinner from "../../../components/Utility/RoundSpinner";
import {Wrapper} from "../Seasons/Games/Games";


const CREATE_PERMISSION_GROUP = gql`
    mutation CreatePermissionGroup($title: String!, $description: String!, $permissions: [ID!]) {
        createPermissionGroup(title: $title, description: $description, permissions: $permissions)
    }
`;



const DefaultPermission =()=> {
    const [source, setSource] = useState([]);
    const [target, setTarget] = useState([]);
    const [permission, setPermission] = useState([]);
    const toast = useRef<any | null>(null);


    const {data, loading:Loading, error} = useQuery(GET_DEFAULT_PERMISSION, {
        // fetchPolicy: 'cache-and-network',
        fetchPolicy: 'network-only',
        onCompleted: (data) => {
            setSource(data?.getAllDefaultPermissions)
        }
    })

    const [CreatePermissionGroup, {loading}] = useMutation<any>(CREATE_PERMISSION_GROUP, {
        awaitRefetchQueries: true,
        refetchQueries: [{query: GET_DEFAULT_PERMISSION} ],
        onCompleted: (data) => {
            toast.current.show({
                severity: 'success',
                summary: 'success',
                detail: `${data?.createPermissionGroup}`,
                life: 30000
            });
            formik.resetForm();
            setTarget([])
        }
    });


    // useEffect(() => {
    //   setSource(data?.getAllDefaultPermissions)
    // }, [data]);


    const onChange = (event:any) => {
      if(loading) return
        setSource(event.source);
        setTarget(event.target);

        const targetIds = event.target.map((item:any) => item._id);
        setPermission(targetIds)
        formik.setFieldValue('permissions', targetIds);

    };



    const ItemTemplate = (item:any) => {
        return (
            <div key={item._id} className="flex flex-wrap p-2 align-items-center gap-3">
                <img className="w-3rem flex-shrink-0 border-round"
                     src={`/layout/images/next1.png`}  alt="logo"/>

                <div className="flex-1 flex flex-column gap-2">
                    <span className="font-bold capitalize">{item.title}</span>
                    <div className="flex align-items-center gap-2 text-sm">
                        <span>{item.description}</span>
                    </div>
                </div>
            </div>
        );
    };


    const formik = useFormik({
        initialValues: {
            title: "",
            permissions: [],
            description: "",
        },
        onSubmit: async (values) => {
            if (!values.title || !values.description || values.permissions.length === 0) {
                toast.current.show({
                    severity: 'error',
                    summary: 'Validation Error',
                    detail: "Please fill in all required fields",
                    life: 3000,
                });
                return;
            }
            try {
              await CreatePermissionGroup({
                    variables: {
                            title: values.title,
                            permissions: values.permissions,
                            description: values.description,
                          }
                })
            } catch (error) {
                console.log(error, "error")
            }

        }
    });



    return (
        // <Wrapper>
            <div>

                {Loading ? (<RoundSpinner/>) : error ? (<ErrorPage Error={error}/>) : (
                    <div className=" px-4 lg:px-6 py-4 px-4 lg:px-6 bg-gray-200"
                         // style={{
                         //     backgroundColor: "rgba(255,255,255,0.7)",
                         //     backdropFilter: "blur(5px)", boxShadow: "0 25px 50px -12px rgba(0,0,0,0.25)"
                         // }}
                    >
                        <Toast ref={toast}/>
                        <div className="card mb-3">
                            <h4>Create Permission (New)</h4>
                            <p>
                                Admin assign permissions to staff and team members to ensure they have
                                the appropriate access and tools to perform their tasks efficiently.
                            </p>
                        </div>
                        <div className="grid formgrid p-fluid">
                            <div className="field mb-2 col-12 md:col-12">
                                <div className="field mb-4 col-12 md:col-12">
                                    <label htmlFor="title">Permission Title</label>
                                    <InputText id="title" name="title"
                                               value={formik.values.title}
                                               onChange={formik.handleChange}/>
                                </div>
                            </div>

                            <div className="p-3">
                                <p className="capitalize"> on the first tab called<span
                                    className="font-bold"> Available Permission</span>
                                    <br/> click to select any
                                    Permission and then click button to move it to the next tab called <span
                                        className="font-bold">Selected Permission</span>
                                </p>
                                {Loading ? <CardSkeleton/> :
                                    <PickList dataKey="_id" source={source} target={target} onChange={onChange}
                                              itemTemplate={ItemTemplate}
                                              filter filterBy="title"
                                        // breakpoint="1280px"
                                        // breakpoint="768px"
                                              breakpoint="1024px"
                                              sourceHeader="Available Permission"
                                              targetHeader="Selected Permission"
                                              sourceStyle={{height: '24rem'}}
                                              targetStyle={{height: '24rem'}}
                                              sourceFilterPlaceholder="Search by name"
                                              targetFilterPlaceholder="Search by name"

                                              showSourceControls={false}
                                              showTargetControls={false}

                                    />}
                            </div>

                            <div className="field mt-4 mb-4 col-12 md:col-12">
                                <div className="field mb-4 col-12 md:col-12">
                                    <label htmlFor="description">Permission Description</label>
                                    <InputTextarea id="description" name="description"
                                                   value={formik.values.description}
                                                   onChange={formik.handleChange}/>
                                </div>
                            </div>

                            <div className="col-12 flex justify-content-end">
                                <Button type="button"
                                        onClick={() => formik.handleSubmit()}
                                        label={loading ? 'Please Wait' : 'create permission group'}
                                        icon="pi pi-cloud-upload"
                                        className="w-auto mt-3  border-none"
                                />
                            </div>
                        </div>

                    </div>


                )}


            </div>
        // </Wrapper>


    );
}


export default DefaultPermission