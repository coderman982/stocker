import {Label} from "@/components/ui/label";
import {Controller} from "react-hook-form";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"

const SelectField = ({ name, label, placeholder, options, control, error, required = false }: SelectFieldProps) => {
    return (
        <div className="space-y-2">
            <Label htmlFor={name} className="form-label">{label}</Label>

            <Controller
                name={name}
                control={control}
                rules={{
                    required: required ? `Please select ${label.toLowerCase()}` : false,
                }}
                render={({ field }) => (
                    <Select value={field.value} onValueChange={field.onChange}>
                        <SelectTrigger
                            id={name}
                            className="select-trigger"
                            aria-invalid={Boolean(error)}
                            aria-describedby={error ? `${name}-error` : undefined}
                        >
                            <SelectValue placeholder={placeholder} />
                        </SelectTrigger>
                        <SelectContent className="rounded-xl border-white/[0.08] bg-gray-800 text-white">
                            {options.map((option) => (
                                <SelectItem value={option.value} key={option.value} className="cursor-pointer rounded-lg focus:bg-white/[0.06] focus:text-white">
                                    {option.label}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                )}
            />
            {error && <p id={`${name}-error`} className="text-xs font-medium text-red-400">{error.message}</p>}
        </div>
    )
}
export default SelectField
