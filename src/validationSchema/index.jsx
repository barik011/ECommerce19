import * as Yup from 'yup'
export const contactSchema = Yup.object({
    name:Yup
    .string()
    .required("Name is required")
    .min(3,"Username must be at least 3 characters")
    .max(20,"Username not more then 20 characters")
    .matches('/[a-zA-Z\s]+$/'),
    email:Yup
    .string()
    .required("Email is required")
    .email("Enter a valid email address"),
    phone:Yup
    .number().required().phone()
})