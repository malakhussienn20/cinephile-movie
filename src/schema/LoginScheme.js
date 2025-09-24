import * as zod from 'zod'
// create scheme

export const Loginscheme = zod.object({

    email: zod.string()
        .nonempty('Email is required')
        .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Email is invalid'),

    password: zod.string()
        .nonempty('Password is required')
        .regex(
            /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[#?!@$%^&*-]).{8,}$/,
            'Password must be at least 8 characters, include one uppercase, one lowercase, one number, and one special character'
        )
})