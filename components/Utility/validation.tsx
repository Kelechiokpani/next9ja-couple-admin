import * as Yup from 'yup';

const validationSchema = Yup.object().shape({
    firstName: Yup.string()
        .required('First Name is required'),
    lastName: Yup.string()
        .required('Last Name is required'),
    email: Yup.string()
        .email('Invalid email address')
        .required('Email is required'),
    phoneNumber: Yup.string()
        .required('Phone Number is required'),
    description: Yup.string()
        .required('Description is required'),
    country: Yup.string()
        .required('Country is required'),
    city: Yup.string()
        .required('City/State is required'),
    socials: Yup.array().of(
        Yup.object().shape({
            type: Yup.string()
                .required('Social Media Type is required'),
            url: Yup.string()
                .url('Invalid URL')
                .required('Social Media URL is required')
        })
    )
});

export default validationSchema;
