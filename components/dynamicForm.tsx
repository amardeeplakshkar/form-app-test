"use client";
import { useState } from "react";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Checkbox } from "./ui/checkbox";
import { Switch } from "./ui/switch";
import { Slider } from "./ui/slider";
import { cn } from "@/lib/utils";

type Option = { label: string; value: string; selected?: boolean };
type Field = {
    type: string;
    label?: string;
    name?: string;
    className?: string;
    subtype?: string;
    multiple?: boolean;
    values?: Option[];
};

export default function DynamicForm({ schema }: { schema: Field[] }) {
    const [formData, setFormData] = useState<{ [key: string]: any }>({});

    const handleChange = (name: string, value: any) => {
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const renderField = (field: Field) => {
        switch (field.type) {
            case "header": {
                const HeaderTag = "h2";
                return <HeaderTag className={field.className}>{field.label}</HeaderTag>;
            }
            case "email":
                return (
                    <div>
                        <Label>{field.label}</Label>
                        <Input
                            type="email"
                            className={field.className}
                            onChange={(e) => handleChange(field.name!, e.target.value)}
                        />
                    </div>
                );

            case "password":
                return (
                    <div>
                        <Label>{field.label}</Label>
                        <Input
                            type="password"
                            className={field.className}
                            onChange={(e) => handleChange(field.name!, e.target.value)}
                        />
                    </div>
                );

            case "date":
                return (
                    <div>
                        <Label>{field.label}</Label>
                        <Input
                            type="date"
                            className={field.className}
                            onChange={(e) => handleChange(field.name!, e.target.value)}
                        />
                    </div>
                );

            case "time":
                return (
                    <div>
                        <Label>{field.label}</Label>
                        <Input
                            type="time"
                            className={field.className}
                            onChange={(e) => handleChange(field.name!, e.target.value)}
                        />
                    </div>
                );

            case "switch":
                return (
                    <div className="flex items-center space-x-2">
                        <Switch
                            checked={formData[field.name!] || false}
                            onCheckedChange={(val) => handleChange(field.name!, val)}
                        />
                        <Label>{field.label}</Label>
                    </div>
                );

            case "slider":
                return (
                    <div>
                        <Label>{field.label}</Label>
                        <Slider
                            defaultValue={[formData[field.name!] || 0]}
                            max={100}
                            step={1}
                            onValueChange={(val) => handleChange(field.name!, val[0])}
                        />
                    </div>
                );

            case "color":
                return (
                    <div>
                        <Label>{field.label}</Label>
                        <Input
                            type="color"
                            className={field.className}
                            onChange={(e) => handleChange(field.name!, e.target.value)}
                        />
                    </div>
                );


            case "rating":
                return (
                    <div>
                        <Label>{field.label}</Label>
                        <div className="flex space-x-1">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <button
                                    key={star}
                                    type="button"
                                    className={cn(
                                        "text-2xl",
                                        (formData[field.name!] || 0) >= star ? "text-yellow-500" : "text-gray-400"
                                    )}
                                    onClick={() => handleChange(field.name!, star)}
                                >
                                    ★
                                </button>
                            ))}
                        </div>
                    </div>
                );



            case "paragraph": {
                const PTag = "p";
                return <PTag className={field.className}>{field.label}</PTag>;
            }

            case "text":
                return (
                    <div>
                        <Label>{field.label}</Label>
                        <Input
                            type={field.subtype || "text"}
                            className={field.className}
                            onChange={(e) => handleChange(field.name!, e.target.value)}
                        />
                    </div>
                );

            case "textarea":
                return (
                    <div>
                        <Label>{field.label}</Label>
                        <Textarea
                            className={field.className}
                            onChange={(e) => handleChange(field.name!, e.target.value)}
                        />
                    </div>
                );

            case "number":
                return (
                    <div>
                        <Label>{field.label}</Label>
                        <Input
                            type="number"
                            className={field.className}
                            onChange={(e) => handleChange(field.name!, e.target.value)}
                        />
                    </div>
                );

            case "radio-group":
                return (
                    <div key={field.name} className="space-y-2">
                        <Label>{field.label}</Label>
                        <RadioGroup
                            name={field.name}
                            value={formData[field.name!] || ""}
                            onValueChange={(val) => handleChange(field.name!, val)}
                        >
                            {field.values?.map((opt) => (
                                <div key={opt.value} className="flex items-center space-x-2">
                                    <RadioGroupItem id={`${field.name}-${opt.value}`} value={opt.value} />
                                    <Label htmlFor={`${field.name}-${opt.value}`}>{opt.label}</Label>
                                </div>
                            ))}
                        </RadioGroup>
                    </div>
                )

            case "checkbox-group":
                return (
                    <div key={field.name} className="space-y-2">
                        <Label>{field.label}</Label>
                        <div className="space-y-2">
                            {field.values?.map((opt) => (
                                <div key={opt.value} className="flex items-center space-x-2">
                                    <Checkbox
                                        id={`${field.name}-${opt.value}`}
                                        checked={formData[field.name!]?.includes(opt.value) || false}
                                        onCheckedChange={(checked) => {
                                            const prev = formData[field.name!] || [];
                                            const newValues = checked
                                                ? [...prev, opt.value]
                                                : prev.filter((v: string) => v !== opt.value);
                                            handleChange(field.name!, newValues);
                                        }}
                                    />
                                    <Label htmlFor={`${field.name}-${opt.value}`}>{opt.label}</Label>
                                </div>
                            ))}
                        </div>
                    </div>
                );


            case "select":
                return (
                    <div key={field.name} className="space-y-2">
                        <Label>{field.label}</Label>
                        <Select
                            value={
                                field.multiple
                                    ? undefined // Radix Select doesn’t support native multiple
                                    : formData[field.name!] || (field.values?.find(v => v.selected)?.value ?? "")
                            }
                            onValueChange={(val) => handleChange(field.name!, val)}
                        >
                            <SelectTrigger className={field.className}>
                                <SelectValue placeholder={`Select ${field.label}`} />
                            </SelectTrigger>
                            <SelectContent>
                                {field.values?.map((opt) => (
                                    <SelectItem key={opt.value} value={opt.value}>
                                        {opt.label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                )


            case "file":
                return (
                    <div>
                        <Label>{field.label}</Label>
                        <Input
                            type="file"
                            className={field.className}
                            multiple={field.multiple}
                            onChange={(e) => handleChange(field.name!, e.target.files)}
                        />
                    </div>
                );

            case "button":
                return (
                    <Button type="button" className={field.className}>
                        {field.label}
                    </Button>
                );

            default:
                return;
        }


    };

    const handleSubmit = () => {
        console.log("Form submitted:", formData);
        alert(JSON.stringify(formData, null, 2));
    };

    return (
        <form className="space-y-4">
            {schema.map((field, i) => (
                <div key={i} className="form-group">
                    {renderField(field)}
                </div>
            ))}

            <Button
                type="button"
                onClick={handleSubmit}
                className="px-4 py-2 bg-blue-500 text-white rounded"
            >
                Submit
            </Button>
        </form>
    );
}
