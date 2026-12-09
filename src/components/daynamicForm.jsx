import { EyeOffIcon, MailIcon } from "lucide-react";

import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { useNavigate } from "react-router";
import { Textarea } from "@/components/ui/textarea";

export default function DaynamicForm(obj) {
  const { title, inputs, actions, handleForm } = obj.obj;
  const Navigate = useNavigate();
  return (
    <form onSubmit={handleForm} className="w-full flex flex-col gap-3">
      <div>
        <h3>{title}</h3>
      </div>

      {inputs.map((item) => {
        if (item.type === "password") {
          return (
            <Field key={item.name} className="w-full ">
              <FieldLabel htmlFor={item.name}>{item.label}</FieldLabel>

              <InputGroup className="w-full">
                <InputGroupInput
                  className="w-full"
                  id={item.name}
                  name={item.name}
                  type="password"
                  placeholder={item.placeholder}
                />

                <InputGroupAddon align="inline-end">
                  <EyeOffIcon />
                </InputGroupAddon>
              </InputGroup>

              <FieldDescription>Enter your password.</FieldDescription>
            </Field>
          );
        }

        if (item.type === "email") {
          return (
            <Field key={item.name} className="w-full">
              <FieldLabel htmlFor={item.name}>{item.label}</FieldLabel>

              <InputGroup className="w-full">
                <InputGroupInput
                  id={item.name}
                  name={item.name}
                  type="email"
                  value={item.value || ""}
                  placeholder={item.placeholder || ""}
                  required={item.required}
                />

                <InputGroupAddon>
                  <MailIcon />
                </InputGroupAddon>
              </InputGroup>
            </Field>
          );
        }
        if (item.type === "select") {
          return (
            <Field key={item.name} className="w-full">
              <FieldLabel htmlFor={item.name}>{item.label}</FieldLabel>

              <select
                id={item.name}
                name={item.name}
                defaultValue={item.value ?? ""}
                required={item.required}
                className="border-input bg-background w-full rounded-md border px-3 py-2 text-sm"
              >
                <option value="" disabled>
                  {item.placeholder}
                </option>

                {item.options.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </Field>
          );
        }
        if (item.type === "date") {
          return (
            <Field key={item.name} className="w-full">
              <FieldLabel htmlFor={item.name}>{item.label}</FieldLabel>

              <InputGroup className="w-full">
                <InputGroupInput
                  id={item.name}
                  name={item.name}
                  type="date"
                  defaultValue={
                    item.value ? String(item.value).slice(0, 10) : ""
                  }
                  placeholder={item.placeholder}
                  required={item.required}
                />
              </InputGroup>
            </Field>
          );
        }
        if (item.type === "textarea") {
          return (
            <Field key={item.name} className="w-full">
              <FieldLabel htmlFor={item.name}>{item.label}</FieldLabel>

              <Textarea
                id={item.name}
                name={item.name}
                placeholder={item.placeholder}
                defaultValue={item.value || ""}
                rows={item.rows || 4}
                className="w-full resize-y"
                required={item.required}
              />
            </Field>
          );
        }
        return (
          <Field key={item.name} className="w-full">
            <FieldLabel htmlFor={item.name}>{item.label}</FieldLabel>

            <InputGroup className="w-full">
              <InputGroupInput
                id={item.name}
                name={item.name}
                type={item.type}
                defaultValue={item.value ?? ""}
                placeholder={item.placeholder}
                required={item.required}
              />
            </InputGroup>
          </Field>
        );
      })}

      <div className="flex justify-between items-center  m-5 gap-2">
        <button
        className="px-5 rounded-lg border-none border-gray-300 bg-gray-100  py-1 text-gray-700 hover:bg-gray-200 transition-colors"
          type="button"
          onClick={() => {
            Navigate(-1);
          }}
        >
          exit
        </button>

        <Button className=" p-5" type="submit">{actions}</Button>
      </div>
    </form>
  );
}
