"use client";

import type { InputHTMLAttributes } from "react";
import type { FieldRule } from "@/common/lib/leads/validation";
import { errorProps, useFormContext } from "./FormContext";
import { FieldError } from "./FieldError";

type Props = Omit<InputHTMLAttributes<HTMLInputElement>, "name" | "required"> & {
  name: string;
  rule?: FieldRule;
  required?: boolean;
};

export function Input({ name, rule = "text", required = false, id, ...rest }: Props) {
  const { errors, recheck } = useFormContext();
  const fid = id ?? name;
  const error = errors[name];
  return (
    <>
      <input
        {...rest}
        id={fid}
        name={name}
        data-rule={rule}
        data-required={required}
        aria-required={required || undefined}
        {...errorProps(error, fid)}
        onChange={(e) => recheck(name, e.currentTarget.value, rule, required)}
      />
      <FieldError id={fid} message={error} />
    </>
  );
}
