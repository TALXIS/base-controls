import React from 'react'
import { ILanguage } from './languages'

const FLAGS: Record<ILanguage['key'], React.ReactNode> = {
    en: <>
        <rect width='60' height='40' fill='#012169' />
        <path d='M0 0L60 40M60 0L0 40' stroke='#fff' strokeWidth='8' />
        <path d='M0 0L60 40M60 0L0 40' stroke='#c8102e' strokeWidth='3' />
        <path d='M30 0V40M0 20H60' stroke='#fff' strokeWidth='12' />
        <path d='M30 0V40M0 20H60' stroke='#c8102e' strokeWidth='7' />
    </>,
    cs: <>
        <rect width='60' height='20' fill='#fff' />
        <rect y='20' width='60' height='20' fill='#d7141a' />
        <path d='M0 0L30 20L0 40Z' fill='#11457e' />
    </>,
    pl: <>
        <rect width='60' height='20' fill='#fff' />
        <rect y='20' width='60' height='20' fill='#dc143c' />
    </>,
    hu: <>
        <rect width='60' height='14' fill='#ce2939' />
        <rect y='13' width='60' height='14' fill='#fff' />
        <rect y='26' width='60' height='14' fill='#477050' />
    </>,
    sv: <>
        <rect width='60' height='40' fill='#006aa7' />
        <rect x='18' width='8' height='40' fill='#fecc00' />
        <rect y='16' width='60' height='8' fill='#fecc00' />
    </>,
}

export const Flag = (props: { language: ILanguage['key'] }) => <svg viewBox='0 0 60 40' width='24' height='16' role='presentation' style={{ borderRadius: 3, boxShadow: '0 0 0 1px rgba(0, 0, 0, 0.15)' }}>
    {FLAGS[props.language]}
</svg>
