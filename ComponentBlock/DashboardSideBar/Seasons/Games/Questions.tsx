import {gql, useMutation, useQuery} from "@apollo/client";
import React, {useRef, useState} from "react";
import {Paginator} from "primereact/paginator";
import {useRouter} from "next/router";
import {GiAbstract019} from "react-icons/gi";
import {Button} from "primereact/button";
import {FormikHelpers, useFormik} from "formik";
import {Toast} from "primereact/toast";
import Template from "../../../../components/Dialog/CustomDialog";
import RoundSpinner from "../../../../components/Utility/RoundSpinner";
import ErrorPage from "../../../../components/Utility/ErrorPage";
import {formatNaira} from "../../../../components/Utility/formtter";
import {Calendar} from "primereact/calendar";


export const GET_QUESTIONS = gql`
    query GetAllQuestions($seasonId: ID!) {
        getAllQuestions(seasonId: $seasonId) {
            _id
            question
            options
            answer
            amount
            disabled
            seasonId
            published
            createdAt
            updatedAt
        }
    }
`

export const PUBLISH_GAMES_MUTATION = gql`
    mutation PublishOrUnpublishQuestion($questionId: ID, $publish: Boolean, $endDate: DateTime, $startDate: DateTime) {
        publishOrUnpublishQuestion(questionId: $questionId, publish: $publish, endDate: $endDate, startDate: $startDate)
    }
`

export const UNPUBLISH_GAME = gql`
    mutation UnpublishQuestion($questionId: ID) {
        UnpublishQuestion(questionId: $questionId)
    }
`


export const publishing = [
    { name: 'publish', value: true },
    // { name: 'Un-publish', value: false },
];




const GamesQuestions = () => {
    const [visible, setVisible] = useState<boolean>(false);
    const title = "Publish Questions"
    const router = useRouter();
    const { seasonId} = router.query
    const toast = useRef<any | null>(null);
    const [totalRecords, setTotalRecords] = useState(0);
    const [dates, setDates] = useState<any>([]);


    const { data, loading:Loading, error} = useQuery(GET_QUESTIONS, {
        fetchPolicy: "network-only",  variables:{seasonId:seasonId},
        nextFetchPolicy: "cache-first",
        // fetchPolicy: "cache-and-network",
        onCompleted: ()=>{
            setTotalRecords(data?.getAllQuestions.length)
        }
    });

    const [PublishOrUnpublishQuestion, {loading}] = useMutation<any>(PUBLISH_GAMES_MUTATION, {
        awaitRefetchQueries: true, refetchQueries:[GET_QUESTIONS], variables:{seasonId:seasonId},
        onCompleted: async (data) => {
            toast.current.show({
                severity: 'success',
                summary: 'success',
                detail: `${data?.publishOrUnpublishQuestion}`,
                life: 10000
            });
            setDates('')
            setVisible(false)
        },
    });

    const [UnpublishQuestion, {loading:Unpublish}] = useMutation<any>(UNPUBLISH_GAME, {
        awaitRefetchQueries: true, refetchQueries:[GET_QUESTIONS], variables:{seasonId:seasonId},
        onCompleted: async (data) => {
            console.log(data,"questions")
            toast.current.show({
                severity: 'success',
                summary: 'success',
                detail: `${data?.UnpublishQuestion}`,
                life: 10000
            });
            setVisible(false)
        },
    });


    const [first, setFirst] = useState(0);
    const [rows, setRows] = useState(5);

    const onPageChange = (event:any) => {
        setFirst(event.first);
        setRows(event.rows);
    };


    const handleUnSet = () => {
        setDates('')
        setVisible(false)
    }


    const handleSet = () => {
        setVisible(true)
    }




    const handleDate = async (id:any, e:any)=>{
          const value = e.value;
          setDates(value);
      }


    const handleSubmit = async(id:any)=>{
        try{
            if (Array.isArray(dates) && dates.length === 2) {
                const [startDate, endDate] = dates;
                const payload = {
                    questionId:id,
                    startDate: startDate,
                    endDate: endDate
                };
                await PublishOrUnpublishQuestion({
                    variables: {
                        publish: true,
                        questionId: payload.questionId,
                        endDate: payload.endDate,
                        startDate: payload.startDate,
                    }
                })
            }
            } catch (error){
                console.log(error)
            }
    }

    const handleUnpublish =  async (id:string)=>{
        try{
            await UnpublishQuestion({
                variables: {
                    questionId: id,
                }
            })
        } catch (error){
            console.log(error)
        }

    }


    return (
        <div>
            {Loading ? ( <RoundSpinner /> ) : error ? ( <ErrorPage Error={error} /> ) : (
                <div className=" p-fluid p-3  border-round" style={{
                    backgroundColor: "rgba(255,255,255,0.41)",
                    backdropFilter: "blur(5px)", boxShadow: "0 25px 50px -12px rgba(0,0,0,0.25)"
                }}
                >
                    <Toast ref={toast}/>
                    <p className=" text-900 text-2xl font-bold mr-2 mb-1 md:mb-2"> Questions (Games)</p>

                    <div className="grid formgrid p-fluid p-3  border-round" style={{
                        // backgroundColor: "rgba(255,255,255,0.8)",
                        // backdropFilter: "blur(5px)", boxShadow: "0 25px 50px -12px rgba(0,0,0,0.25)"
                    }}>

                        {data?.getAllQuestions?.map((data: any) => (
                            <div className="field mb-4 col-12 md:col-6" key={data?._id}>
                                <div className="mb-2 flex">
                                    <div className="flex flex-column align-items-center"
                                         style={{width: '2rem'}}>
                            <span
                                className="bg-pink-600 text-0 flex align-items-center justify-content-center border-circle p-2">
                                 <i className="pi pi-inbox text-xl"/>
                            </span>
                                        <div className="h-full bg-pink-600"
                                             style={{width: '2px', minHeight: '5rem'}}></div>
                                    </div>

                                    <div className="ml-3 mb-4 surface-card shadow-2 border-round p-4 flex-auto">

                                        <p className="text-500 text-sm mt-0">Date
                                            Added: {new Date(data.updatedAt).toLocaleString()}</p>


                                        <div className="border-round p-4">

                                            <div className="mb-5">
                                                <p className=" text-900 text-1xl font-bold mr-2 mb-1 md:mb-2">Prize</p>
                                                <p className=" text-900 font-normal mr-2 mb-1 md:mb-2 capitalize">
                                                    {formatNaira(data?.amount)}
                                                </p>
                                            </div>

                                            <div className="mb-5">
                                                <p className=" text-900 text-1xl font-bold mr-2 mb-1 md:mb-2">Question</p>
                                                <p className=" text-900 font-normal mr-2 mb-1 md:mb-2 capitalize">
                                                    {data?.question}</p>
                                            </div>

                                            <div className="mb-5">
                                                <p className=" text-900 text-1xl font-bold mr-2 mb-1 md:mb-2">Correct
                                                    Answer</p>
                                                <p className=" text-green-700 text-2xl font-normal mr-2 mb-1 md:mb-2 capitalize">
                                                    <GiAbstract019 className="text-2xl mr-2"/>
                                                    {data?.answer}</p>
                                            </div>

                                            <p className=" text-900 text-1xl font-bold mr-2 mb-1 md:mb-2">Answer
                                                Options</p>

                                            <ul className=" p-0 mt-4">
                                                {data?.options?.map((option: any, index: any) => (
                                                    <li key={index}
                                                        className=" capitalize flex flex-column md:flex-row md:align-items-center md:justify-content-between mb-3">

                                     <span
                                         className="inline-block text-900 font-medium mr-2 mb-1 md:mb-0">{index + 1}. {option}</span>

                                                    </li>
                                                ))}


                                            </ul>
                                        </div>

                                        <div
                                            className="field mb-4 col-12 md:col-12 flex justify-content-end">

                                            {data?.published === true ? (
                                                <Button type="button"
                                                        label={Unpublish ? 'Please Wait' : 'Un-publish Game'}
                                                        icon="pi pi-cloud"
                                                        className="w-auto mt-3 bg-gray-600  border-none"
                                                        onClick={() => {
                                                            handleUnpublish(data._id)
                                                        }}
                                                />
                                            ) : (
                                                <div>

                                                    <Button type="button"
                                                            onClick={() => {
                                                                handleSet()
                                                            }}
                                                            label={loading ? 'Please Wait' : 'publish game'}
                                                            icon="pi pi-cloud-upload"
                                                            className="w-auto mt-3  border-none"
                                                    />

                                                    <Template visible={visible} setVisible={handleUnSet}
                                                              title={title}>
                                                        <div>

                                                            <div className="text-900 field mb-4 col-12 md:col-12">
                                                                <label htmlFor="dates font-bold">Start Date - End Date</label>

                                                              <div>
                                                                  <Calendar id="dates" name="dates"
                                                                            value={dates}
                                                                            onChange={(e:any) => handleDate(data._id, e)}
                                                                            className="w-full"
                                                                            selectionMode="range"
                                                                            readOnlyInput
                                                                            hideOnRangeSelection
                                                                            dateFormat="dd/mm/yy"
                                                                            showTime hourFormat="12"
                                                                  />
                                                              </div>

                                                            </div>

                                                          <div className="flex justify-content-end">
                                                              <Button type="button"
                                                                      onClick={() => handleSubmit(data._id)}
                                                                      label={loading ? 'Please Wait' : 'publish'}
                                                                      icon="pi pi-cloud-upload"
                                                                      className="w-auto mt-1  border-none"
                                                              />
                                                          </div>

                                                        </div>
                                                    </Template>
                                                </div>
                                            )}


                                        </div>
                                    </div>
                                </div>

                            </div>
                        ))}
                        <div className="field mb-4 col-12 md:col-12">
                            <Paginator first={first} rows={rows} totalRecords={totalRecords}
                                       onPageChange={onPageChange}/>
                        </div>
                    </div>


                </div>
            )}

        </div>

    )
}

export default GamesQuestions