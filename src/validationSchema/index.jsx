import * as Yup from 'yup'
export const contactSchema = Yup.object({
    name:Yup
    .string()
    .required("Name is required")
    .min(3,"Username must be at least 3 characters")
    .max(20,"Username not more then 20 characters"),
    email:Yup
    .string()
    .required("Email is required")
    .email("Enter a valid email address"),
    phone:Yup
    .string()
    .required('Phone is required')
    .matches(/^[0-9]{10}$/, 'Phone number must be exactly 10 digits'),
    message:Yup
    .string()
    .required()
    .min(3)
    .max(2000)
})

export const subscribeSchema=Yup.object({
    email:Yup
    .string()
    .required("Please enter email")
    .email("Please enter valid email")
})
