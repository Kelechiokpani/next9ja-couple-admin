import {Tag} from "primereact/tag";
import {gql, useMutation, useQuery} from "@apollo/client";
import {HiOutlineMail} from "react-icons/hi";
import {LuPhoneCall} from "react-icons/lu";
import {AiOutlineGlobal} from "react-icons/ai";
import React, {useRef, useState} from "react";
import * as yup from "yup";
import {FormikHelpers} from "formik";
import {Button} from "primereact/button";
import {Toast} from "primereact/toast";
import {useRouter} from "next/router";
import CustomForm, {IFormInput, IFormValues} from "../../../../components/custorm-form";
import EnumDropdown from "../../../../components/custorm-form/CustomInput/EnumDropdown";
import {sortOptions} from "../SeasonHouseMates/SeasonHouseMates";
import Template from "../../../../components/Dialog/CustomDialog";
import ErrorPage from "../../../../components/Utility/ErrorPage";
import RoundSpinner from "../../../../components/Utility/RoundSpinner";
import TimeDisplay from "../../../../components/Utility/TimeFormatter";



export const GET_COUPLES = gql`
    query Query($coupleId: ID!) {
        getCoupleById(coupleId: $coupleId)
    }
    `


const UPDATE_HOUSE_MATE_STATUS = gql`
    mutation UpdateHousemateEvictionStatus($housemateId: ID!, $status: IHousemateStatusEnum) {
        updateHousemateEvictionStatus(housemateId: $housemateId, status: $status)
    }
`;


const schema = yup.object({
    status: yup.string().required(),
});


const inputList: Array<IFormInput> = [
    {
        name: "status",
        as: EnumDropdown,
        placeholder: "status",
        options: sortOptions
    },

];


const AboutCouple = ({coupleId, seasonId}:any)=>{
    const [visible, setVisible] = useState<boolean>(false);
    const title = "Update House Mate Status"
    const router = useRouter();
    const toast = useRef<any>(null);
    const [sortKey, setSortKey] = useState('normal');



    const {data, loading, error}: any = useQuery(GET_COUPLES, {
        // fetchPolicy: 'cache-and-network',
        fetchPolicy: 'network-only',
        variables: {coupleId: coupleId}
    })



    const handleSet = () => {
        setVisible(true)
    }

    const [UpdateHousemateEvictionStatus, { data:Data, loading:Loading}] = useMutation(UPDATE_HOUSE_MATE_STATUS, {
        refetchQueries: [{query: GET_COUPLES, variables:{coupleId:coupleId}}],
        onCompleted: async (data) => {
            await toast.current.show({
                severity: 'success',
                summary: 'success',
                detail: `${data?.updateHousemateEvictionStatus}`,
                life: 110000,
            });
            setVisible(false)
        },
    });


    const handleSubmit = async (payload: IFormValues, helpers: FormikHelpers<IFormValues>) => {
        UpdateHousemateEvictionStatus({variables: {
                status: payload.status.toString,
                housemateId: coupleId
            }})
            .then((data) => {
                console.log(data, "......then")
            }).catch((error) => {
            console.log(error)
        })
    };


    const DateAndTimeRow = ({rowData}: any) => {
        const updatedAtDate = new Date(rowData?.createdAt);
        const date = updatedAtDate.toLocaleDateString();
        const time = updatedAtDate.toLocaleTimeString();
        return (
            <div className="flex">
                <div className="text-sm">{date}</div>
                <div className="pl-3 text-sm">{time}</div>
            </div>
        );
    };

    return (
      <div>
          {loading ? (
              <RoundSpinner/>
          ) : (
              <div>
                  {error ? (
                      <ErrorPage Error={error}/>
                  ) : (
                      <div
                          className="surface-card border-none  justify-content-center md:justify-content-end bg-no-repeat bg-cover md:bg-contain"
                          style={{backgroundImage: 'url("/layout/images/next2.png")',
                              backdropFilter: "blur(5px)",
                              boxShadow: "0 25px 50px -12px rgba(0,0,0,0.25)",
                              borderTop:"3px solid #633889", borderRadius:"10px"}}>
                          <Toast ref={toast}/>


                          <div>
                              <div className="p-4" style={{
                                  // backgroundColor: "rgba(255,255,255, 10)",
                                  backdropFilter: "blur(5px)",
                                  // boxShadow: "0 25px 50px -12px rgba(0,0,0,0.25)"
                              }}>

                                  <div className="flex justify-content-between">

                                      <div>
                                          <div className="font-medium text-2xl text-900 mb-3">Couples Profile</div>
                                          <div className="text-900 mb-5"> Next Najia Couple 1</div>
                                      </div>



                                  </div>

                                  <div className="flex justify-content-between">
                                      <div className="text-900 font-bold mb-3"> Vote:
                                          <span
                                              className="ml-2 text-green-800">{data?.getCoupleById?.votes || 0}</span>
                                      </div>
                                      <div>
                                          <div className="text-900 font-bold mb-1"> Status:
                                              <span
                                                  className="ml-2 text-green-800">{data?.getCoupleById?.status}</span>
                                          </div>
                                          <div className="text-900 font-bold mb-5"> Date:
                                              <span className="ml-2 font-normal text-sm mt-3">
                                     {data?.getCoupleById?.coupledAt
                                         ?  <TimeDisplay createdAt={data?.getCoupleById?.coupledAt} />
                                         : "N/A"}
                                </span>
                                          </div>

                                      </div>

                                  </div>

                                  <div>
                                      <div className="text-lg text-900 text-indigo-800 font-bold mb-2"> Couple 1</div>

                                      <ul
                                          className="bg-indigo-50 list-none p-2 m-0 border-round border-300">
                                          <li className="flex align-items-center py-3 px-2 flex-wrap surface-ground">
                                              <div className="text-900 w-full md:w-2 font-medium">Full Name:</div>
                                              <div
                                                  className="text-900 w-full md:w-10">{data?.getCoupleById?.housemate1Details?.firstName} {data?.getCoupleById?.housemate1Details?.lastName}</div>
                                          </li>
                                          <li className="flex align-items-center py-3 px-2 flex-wrap ">
                                              <div className="text-900 w-full md:w-2 font-medium">Details:
                                              </div>
                                              <div className="text-900 w-full md:w-10">
                                                  <div className="grid mt-0 mr-0">
                                                      <div className="col-12 md:col-6">
                                                          <div
                                                              className="p-3 border-1 surface-border border-round surface-card">
                                                              <div className="text-900 ">
                                                                  <HiOutlineMail
                                                                      className="pt-1 text-lg text-orange-300"/>
                                                                  <span className="font-medium">Email</span>
                                                              </div>
                                                              <div className="text-900">
                                                                  {data?.getCoupleById?.housemate1Details?.email}
                                                              </div>


                                                              <div className="text-900 mt-4">
                                                                  <LuPhoneCall
                                                                      className="pt-1 text-lg text-orange-300"/>
                                                                  <span
                                                                      className="font-medium">Phone Number </span>
                                                              </div>
                                                              <div
                                                                  className="text-900 mt-2">{data?.getCoupleById?.housemate1Details?.phoneNumber}</div>
                                                          </div>
                                                      </div>
                                                      <div className="col-12 md:col-6">
                                                          <div
                                                              className="p-3 border-1 surface-border border-round surface-card">
                                                              <div className="text-900 mb-2">
                                                                  <AiOutlineGlobal
                                                                      className="pt-1 text-lg text-orange-300"/>
                                                                  <span className="font-medium">Country</span>
                                                              </div>
                                                              <div className="text-900">
                                                                  {data?.getCoupleById?.housemate1Details?.country}
                                                              </div>


                                                              <div className="text-900 mt-3">
                                                                  <AiOutlineGlobal
                                                                      className="pt-1 text-lg text-orange-300"/>
                                                                  <span
                                                                      className="font-medium">State / City </span>
                                                              </div>
                                                              <div
                                                                  className="text-900 mt-2">{data?.getCoupleById?.housemate1Details?.city}</div>
                                                          </div>
                                                      </div>


                                                  </div>
                                              </div>
                                          </li>

                                          <li className="flex align-items-center py-3 px-2 flex-wrap surface-ground">
                                              <div className="text-900 w-full md:w-2 font-medium">Housemate vote:
                                              </div>
                                              <div
                                                  className="text-900 w-full md:w-10">
                                                  {data?.getCoupleById?.housemate1Details?.totalVotes || 0}
                                              </div>
                                          </li>

                                          <li className="flex align-items-center py-3 px-2 flex-wrap">
                                              <div className="text-900 w-full md:w-2 font-medium">Socials:</div>

                                              <div className="text-900 w-full md:w-12 p-3">
                                                  {data?.getCoupleById?.housemate1Details?.socials.map((media: any, index: any) => (
                                                      <Tag key={index} className="mr-2 bg-orange-200 text-900"
                                                           value={media.url} rounded/>
                                                  ))}
                                              </div>


                                          </li>

                                          <li className="flex align-items-center py-3 px-2 flex-wrap surface-ground">
                                              <div className="text-900 w-full md:w-2 font-medium">House Mate Status:
                                              </div>
                                              <div
                                                  className="text-900 w-full md:w-10 uppercase font-bold">{data?.getCoupleById?.housemate1Details?.status}</div>
                                          </li>


                                      </ul>
                                  </div>


                                  <div className="mt-4 surface-border border-top-1   col-12"></div>


                              </div>
                          </div>

                          <Template visible={visible} setVisible={setVisible} title={title}>
                              <div>
                                  <div className="font-medium text-1xl text-900 mb-3">Update Status</div>
                                  <CustomForm
                                      enableReinitialize
                                      initialValues={{status: "",}}
                                      initialSchema={schema}
                                      submitButtonText={"update"}
                                      onSubmitFunction={handleSubmit}
                                      loading={Loading}
                                      formInputs={inputList}
                                  />
                              </div>
                          </Template>
                      </div>

                  )}
              </div>

          )
          }
      </div>


    )
}

export default AboutCouple