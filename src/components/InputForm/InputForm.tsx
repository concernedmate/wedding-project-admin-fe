import { useRef } from "react"

interface InputFormData<T extends object> {
    label?: string
    type: "text" | "number" | "password"
    formKey: keyof T
    value: string | number | null | undefined
    original_value?: string | number
    setForm?: React.Dispatch<React.SetStateAction<T | null>>
    onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void
    onClick?: (event: React.MouseEvent<HTMLInputElement, MouseEvent>) => void
    required?: boolean
    placeholder?: string
    popupPilih?: boolean
}

export default function InputForm<T extends object>(props: InputFormData<T>) {
    const textinputRef = useRef<HTMLInputElement | null>(null)

    const { label, type, formKey, value, original_value, setForm, onChange, onClick, required, popupPilih, placeholder } = props

    const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!setForm) return

        setForm((prev) => {
            let newValue: string | number | null = e.target.value

            if (type === "number") {
                newValue = e.target.value === '' ? null : Number(e.target.value)
            }

            return { ...(prev ?? {} as T), [formKey]: newValue }
        })
    }

    const handleOnClick = (e: React.MouseEvent<HTMLInputElement, MouseEvent>) => {
        onClick?.(e)
    }

    const handleInputFocus = () => {
        setTimeout(() => {
            textinputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
        }, 300)
    }

    return <>
        {label && <label className="label-form-popup">{label}</label>}
        <input
            ref={textinputRef}
            type={type}
            value={value === null ? '' : value ?? original_value ?? ''}
            onChange={onChange ?? handleOnChange}
            onClick={handleOnClick}
            onFocus={handleInputFocus}
            placeholder={placeholder ?? ""}
            className={`input-form-popup ${popupPilih ? 'cursor-pointer' : ''}`}
            required={required}
        />
    </>
}
