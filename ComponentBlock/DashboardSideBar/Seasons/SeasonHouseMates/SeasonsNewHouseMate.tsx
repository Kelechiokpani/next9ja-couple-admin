import {Button} from "primereact/button";
import {InputText} from "primereact/inputtext";
import {Dropdown} from "primereact/dropdown";
import {
    CitySelect,
    CountrySelect,
    StateSelect,
} from "react-country-state-city";
import "react-country-state-city/dist/react-country-state-city.css";
import React, {useEffect, useRef, useState} from "react";
import {gql, useMutation, useQuery} from "@apollo/client";
import {
    GET_SEASON_HOUSEMATES,
} from "../../../../components/GraphQl/Query";
import {Toast} from "primereact/toast";
import {useFormik} from "formik";
import {InputTextarea} from "primereact/inputtextarea";
import styled from "styled-components";
import {useRouter} from "next/router";
import * as Yup from "yup";

const ADD_NEW_HOUSEMATE = gql`
    mutation AddHousemate($data: createHousemateInput!) {
        addHousemate(data: $data)
    }
`;

const validationSchema = Yup.object().shape({
    firstName: Yup.string().required('First name is required'),
    lastName: Yup.string().required('Last name is required'),
    email: Yup.string().email('Invalid email address').required('Email is required'),
    phoneNumber: Yup.string().required('Phone number is required'),
    country: Yup.string().required('Country is required'),
    city: Yup.string().required('City is required'),
    description: Yup.string().required('Description is required'),
    socials: Yup.array().of(
        Yup.object().shape({
            type: Yup.string().required('Social type is required'),
            url: Yup.string().url('Invalid URL').required('URL is required')
        })
    )
});



const SeasonsNewHouseMate = ( {setVisibleRight}:any)=>{
    const router = useRouter();
    const toast = useRef<any | null>(null);
    const [title, setTitle] = useState('');
    const [countryid, setCountryid] = useState(0);
    // const [stateid, setstateid] = useState(0);

    const {houseMateId, seasonId} = router.query


    const [AddHousemate, {loading}] = useMutation<any>(ADD_NEW_HOUSEMATE, {
        awaitRefetchQueries: true,
        refetchQueries: [{query: GET_SEASON_HOUSEMATES, variables: {seasonId: seasonId, status: "in_housemate",  page: 1, limit: 20}}],
        onCompleted: (data) => {
            toast.current.show({
                severity: 'success',
                summary: 'success',
                detail: `${data?.addHousemate}`,
                life: 30000
            });
            // formik.resetForm();
            // Reset form except for seasonId
            formik.resetForm({
                values: {
                    ...formik.values,
                    city: "",
                    country: "",
                    description: "",
                    email: "",
                    firstName: "",
                    lastName: "",
                    phoneNumber: "",
                }
            });
            setVisibleRight(false)
        },

    });

     const formik = useFormik({
        initialValues: {
            city: "",
            country: "",
            description: "",
            email: "",
            firstName: "",
            lastName: "",
            phoneNumber: "",
            seasonId: seasonId,
            socials: [{type: "", url: ""}] as any,
        },
         validationSchema,
        onSubmit: async (values) => {
            const isValidSocials = values.socials.every(
                (social) => social.type && validateUrl(social.url, social.type)
            )
            if (!isValidSocials) {
                toast.current.show({
                    severity: 'error',
                    summary: 'Validation Error',
                    detail: "Please fill in all required fields",
                    life: 1000,
                });
                return;
            }

          try{
            await AddHousemate({
                  variables: {
                      data: {
                          city: values.city,
                          country: values.country,
                          description: values.description,
                          email: values.email,
                          firstName: values.firstName,
                          lastName: values.lastName,
                          phoneNumber: values.phoneNumber,
                          seasonId: values.seasonId,
                          socials: values.socials
                      }
                  }
              }).then(({data}) => {
                  console.log(data, 'successful');
              })
          }catch(error){
              console.log(error)
          }
        }

    });


    const handleSocialTypeChange = (index: number, selectedType: string) => {
        const updatedSocials = [...formik.values.socials];
        updatedSocials[index].type = selectedType;
        switch (selectedType) {
            case "instagram":
                updatedSocials[index].url = "https://instagram.com/";
                break;
            case "tiktok":
                updatedSocials[index].url = "https://tiktok.com/@";
                break;
            case "twitter":
                updatedSocials[index].url = "https://x.com/";
                break;
            default:
                updatedSocials[index].url = "";
        }
        formik.setFieldValue(`socials[${index}].type`, selectedType);
        formik.setFieldValue(`socials[${index}].url`, updatedSocials[index].url);
    };

    const handleSocialUrlChange = (index: number, url: string) => {
        const updatedSocials = [...formik.values.socials];
        const type = updatedSocials[index].type;
        const isValidUrl = validateUrl(url, type);
        if (isValidUrl) {
            updatedSocials[index].url = url;
            formik.setFieldValue(`socials[${index}].url`, url);
        } else {
            // Clear the URL if it's invalid
            updatedSocials[index].url = "";
            formik.setFieldValue(`socials[${index}].url`, "");
        }
    };

    const getDropdownOptions = (index: number) => {
        const selectedTypes = formik.values.socials.map((social) => social.type);
        return [
            { label: "Instagram", value: "instagram", disabled: false },
            { label: "Tiktok", value: "tiktok", disabled: false },
            { label: "Twitter", value: "twitter", disabled: false },
        ].filter((option) => !selectedTypes.includes(option.value));
    };

    const getSocialUrlPrefix = (type: string) => {
        switch (type) {
            case "instagram":
                return "https://instagram.com/";
            case "tiktok":
                return "https://tiktok.com/@";
            case "twitter":
                return "https://x.com/";
            default:
                return "";
        }
    };

    const addSocial = () => {
        const lastSocial = formik.values.socials[formik.values.socials.length - 1];
        if (lastSocial && validateUrl(lastSocial.url, lastSocial.type)) {
            if (formik.values.socials.length < 3) {
                formik.setFieldValue("socials", [
                    ...formik.values.socials,
                    { type: "", url: "" },
                ]);
            }
        } else{
            toast.current.show({
                severity: 'info',
                summary: 'info',
                detail: `  Please enter a username for ${lastSocial?.url},  before adding a new socials`,
                life: 1000
            });
        }
    };

    const removeSocial = (indexToRemove: number) => {
        const updatedSocials = formik.values.socials.filter(
            (_, index) => index !== indexToRemove
        );
        formik.setFieldValue("socials", updatedSocials);
    };

    const validateUrl = (url: string, type: string) => {
        // Ensure the URL has a username at the end
        const regexMap: { [key: string]: RegExp } = {
            instagram: /^https:\/\/instagram\.com\/[A-Za-z0-9._%+-]+$/,
            tiktok: /^https:\/\/tiktok\.com\/@.+$/,
            twitter: /^https:\/\/x\.com\/[A-Za-z0-9._%+-]+$/,
        };
        return regexMap[type]?.test(url) || false;
    };






    return(
        <div>
            <Toast ref={toast}/>
                <div className="p-4"
                     style={{
                         // backgroundColor: "rgba(255,255,255,10)",
                         backgroundColor: "rgba(138,137,137,0.39)",
                         borderRadius:"1rem",
                    backdropFilter:"blur(9px)",
                    // boxShadow: "0 25px 50px -12px rgba(0,0,0,0.25)"
                }}>

                    <div className="text-900 font-bold text-900 text-2xl mb-6">New House Mate
                        <i className="pi pi-user-edit ml-2 mt-2 text-orange-500" style={{fontSize: '2rem'}}></i>
                    </div>

                    <div className="grid formgrid p-fluid">
                        <div className="field mb-4 col-12 md:col-6">
                            <label htmlFor="firstName" className="font-medium text-900">First Name</label>
                            <InputText type="text"
                                       placeholder="First Name"
                                       id="firstName"
                                       name="firstName"
                                       value={formik.values.firstName}
                                       onBlur={formik.handleBlur}
                                       onChange={formik.handleChange}
                                       className={`w-full pl-9 pr-3 rounded-lg border-1 outline-none text-md capitalize ${formik.errors.firstName && formik.touched.firstName ? '' : 'border-gray-400'}`}
                            />
                            {formik.errors.firstName && formik.touched.firstName && (
                                <div className="text-red-500 text-xs mt-1">{formik.errors.firstName}</div>
                            )}
                        </div>
                        <div className="field mb-4 col-12 md:col-6">
                            <label htmlFor="lastName" className="font-medium text-900">Last Name</label>
                            <InputText type="text"
                                       placeholder="Last Name"
                                       id="lastName"
                                       name="lastName"
                                       value={formik.values.lastName}
                                       onBlur={formik.handleBlur}
                                       onChange={formik.handleChange}
                                       className={`w-full pl-9 pr-3 rounded-lg border-1 outline-none text-md capitalize ${formik.errors.lastName && formik.touched.lastName ? ' ' : 'border-gray-400'}`}
                            />
                            {formik.errors.lastName && formik.touched.lastName && (
                                <div className="text-red-500 text-xs mt-1">{formik.errors.lastName}</div>
                            )}
                        </div>
                        <div className="field mb-4 col-12 md:col-6">
                            <label htmlFor="email" className="font-medium text-900">House Mate Email</label>
                            <InputText type="email"
                                       placeholder="Email"
                                       id="email"
                                       name="email"
                                       value={formik.values.email}
                                       onBlur={formik.handleBlur}
                                       onChange={formik.handleChange}
                                       className={`w-full pl-9 pr-3 rounded-lg border-1 outline-none text-md  ${formik.errors.email && formik.touched.email ? ' ' : 'border-gray-400'}`}
                            />
                            {formik.errors.email && formik.touched.email && (
                                <div className="text-red-500 text-xs mt-1">{formik.errors.email}</div>
                            )}

                        </div>
                        <div className="field mb-4 col-12 md:col-6">
                            <label htmlFor="phone" className="font-medium text-900">Phone Number</label>
                            <InputText type="phone"
                                       placeholder="Phone"
                                       id="phone"
                                       name="phoneNumber"
                                       value={formik.values.phoneNumber}
                                       onBlur={formik.handleBlur}
                                       onChange={formik.handleChange}
                                       className={`w-full pl-9 pr-3 rounded-lg border-1 outline-none text-md  ${formik.errors.phoneNumber && formik.touched.phoneNumber ? ' ' : 'border-gray-400'}`}
                            />

                            {formik.errors.phoneNumber && formik.touched.phoneNumber && (
                                <div className="text-red-500 text-xs mt-1">{formik.errors.phoneNumber}</div>
                            )}


                        </div>

                        <div className="surface-border border-top-1 opacity-50 mb-3 col-12"></div>

                        <div className="field mb-4 col-12 md:col-6">
                            <label htmlFor="country"
                                   className="font-medium text-900">Country</label>
                            <DropSelect style={{backgroundColor:"white"}}>
                                <CountrySelect
                                    id="country"
                                    name="country"
                                    value={formik.values.country}
                                    onBlur={formik.handleBlur}
                                    onChange={(e: any) => {
                                        formik.setFieldValue('country', e.name);
                                        setCountryid(e.id);
                                    }}
                                    placeHolder="Select Country"
                                    className={`w-full pl-9 pr-3 rounded-lg border-1 outline-none text-md capitalize ${formik.errors.country && formik.touched.country ? ' ' : 'border-gray-400'}`}
                                />
                            </DropSelect>
                            {formik.errors.country && formik.touched.country && (
                                <div className="text-red-500 text-xs mt-1">{formik.errors.country}</div>
                            )}
                        </div>

                        <div className="field mb-4 col-12 md:col-6">
                            <label htmlFor="city" className="font-medium text-900">City /
                                State</label>
                            <DropSelect style={{backgroundColor:"white"}}>
                                <StateSelect
                                    id="city"
                                    name="city"
                                    value={formik.values.city}
                                    onBlur={formik.handleBlur}
                                    onChange={(e: any) => {
                                        formik.setFieldValue('city', e.name);
                                        // setstateid(e.id);
                                    }}
                                    countryid={countryid}
                                    placeHolder="Select State"
                                    className={`w-full pl-9 pr-3 rounded-lg border-1 outline-none text-md capitalize ${formik.errors.city && formik.touched.city ? ' ' : 'border-gray-400'}`}
                                />
                            </DropSelect>
                            {formik.errors.city && formik.touched.city && (
                                <div className="text-red-500 text-xs mt-1">{formik.errors.city}</div>
                            )}

                        </div>

                        <div className="surface-border border-top-1 opacity-50 mb-3 col-12"></div>
                        <div className="field mb-4 col-12 md:col-12">
                            <label htmlFor="serviceDescription" className="font-medium text-900">House Mate Bio</label>
                            <InputTextarea id="description" rows={5} autoResize name="description"
                                           placeholder="House Mate Bio"
                                           value={formik.values.description}
                                           onBlur={formik.handleBlur}
                                           onChange={formik.handleChange}
                                           className={`w-full pl-9 pr-3 rounded-lg border-1 outline-none text-md lowercase ${formik.errors.description && formik.touched.description ? ' ' : 'border-gray-400'}`}
                            />
                            {formik.errors.description && formik.touched.description && (
                                <div className="text-red-500 text-xs mt-1">{formik.errors.description}</div>
                            )}
                        </div>

                        <div className="surface-border border-top-1 opacity-50 mb-3 col-12"></div>

                        <div className="field mb-4 col-12 md:col-12">
                            <div className="flex justify-content-between mb-2 pl-2 pr-2">
                                <label htmlFor="socials" className="font-medium text-900">Socials</label>
                                <label htmlFor="socials" className="font-medium text-900 ml-8"> Account Url /
                                    Username</label>
                                {/*<label htmlFor="socials" className="font-medium text-900 ml-3">Remove</label>*/}
                            </div>
                            {formik.values.socials.map((social:any, index:any) => (
                                <div key={index} className="flex mb-2">
                                   <div className="w-5">
                                       <Dropdown
                                           value={social.type}
                                           options={getDropdownOptions(index)}
                                           onChange={(e:any) => handleSocialTypeChange(index, e.value)}
                                           placeholder={`${social.type}` || "Select Socials"}
                                           className={`w-full pl-9 pr-3 rounded-lg border-1 outline-none text-sm capitalize ${formik.errors.socials?.[index]?.type && formik.touched.socials?.[index]?.type ? ' ' : 'border-gray-400'}`}
                                       />
                                       {formik.errors.socials?.[index]?.type && formik.touched.socials?.[index]?.type && (
                                           <div className="text-red-500 text-xs mt-1">{formik.errors.socials?.[index]?.type}</div>
                                       )}
                                   </div>
                                    {social.type && (
                                        <InputText
                                            // value={social.url || ''}
                                            value={social.url || getSocialUrlPrefix(social.type)}
                                            onChange={(e) => handleSocialUrlChange(index, e.target.value)}
                                            placeholder={`Enter ${social.type} URL`}
                                            className="w-6 ml-2"
                                        />
                                    )}


                                    {formik.values.socials.length > 1 && (
                                        <i className="pi pi-times-circle text-2xl mt-2 ml-3 text-red-600 cursor-pointer"
                                           onClick={() => removeSocial(index)}
                                        />
                                        // <Button
                                        //     type="button"
                                        //     label="Remove"
                                        //     onClick={() => removeSocial(index)}
                                        //     className="w-1 ml-2 text-xs"
                                        // />
                                    )}

                                </div>
                            ))}


                            {formik.values.socials.length < 3 && (
                                <Button
                                    icon="pi pi-instagram"
                                    type="button"
                                    label="Add new socials"
                                    onClick={addSocial}
                                    className="w-3 text-xs bg-white text-900"
                                />
                            )}
                        </div>


                        <div className="col-12 flex justify-content-end">
                            <Button type="button"
                                    onClick={() => formik.handleSubmit()}
                                    label={loading ? 'Please Wait' : 'add house mate'}
                                    icon={loading ? 'pi pi-spin pi-spinner' : 'pi pi-cloud-upload'}
                                    disabled={loading}
                                    className={`w-auto mt-3 border-none capitalize`}
                            />
                        </div>
                    </div>
                </div>


            <section>

            </section>
        </div>

    )
}


const DropSelect = styled.div`

    .rcsd.rcsd-dropdown .rcsd-input input {
        width: 100%;
        outline: 0;
        //border:none;
        padding: 14px 20px;
        border-radius: 20px;
        background: 0 0 !important;
        //border:1px solid #21c45c;
    }

    .rcsd.rcsd-dropdown .rcsd-input i.icon {
        cursor: pointer;
        position: absolute;
        line-height: 1em;
        right: 4px;
        top: 20%;
        font-size: 1em;
    }


    .stsearch-box input {
        width: 100%;
        border: none;
        outline: 0;
        padding: 9px 15px;
        background: 0 0 !important;
    }

    .stdropdown-tools {
        display: none;
    }
`
export default SeasonsNewHouseMate

