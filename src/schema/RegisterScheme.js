import * as zod from 'zod'
// create scheme

export const Registerscheme = zod.object({
    name: zod.string()
        .nonempty('Name is required')
        .min(3, 'Name must be at least 3 characters long')
        .max(20, 'Name must be at most 20 characters long'),

    email: zod.string()
        .nonempty('Email is required')
        .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Email is invalid'),

    password: zod.string()
        .nonempty('Password is required')
        .regex(
            /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[#?!@$%^&*-]).{8,}$/,
            'Password must be at least 8 characters, include one uppercase, one lowercase, one number, and one special character'
        ),

    rePassword: zod.string()
        .nonempty('Conform password is required'),

    dateOfBirth: zod.coerce.date()
        .refine((date) => {
            const birthDate = date.getFullYear()
            const now = new Date().getFullYear()
            const age = now - birthDate
            return age >= 13
        }, 'You must be 13 years or older'),

    gender: zod.string()
        .nonempty('Gender is required')
        .regex(/^(male|female)$/, 'Enter valid gender')
}).refine(
    (data) => data.password === data.rePassword,
    {
        message: 'Passwords do not match',
        path: ['rePassword'],
    }
);