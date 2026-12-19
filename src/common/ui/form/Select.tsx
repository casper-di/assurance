"use client";

import type { SelectHTMLAttributes } from "react";
import { errorProps, useFormContext } from "./FormContext";
import { FieldError } from "./FieldError";

type Props = Omit<SelectHTMLAttributes<HTMLSelectElement>, "name" | "required"> & {
  name: string;
  required?: boolean;
};

export function Select({ name, required = false, id, children, ...rest }: Props) {
  const { errors, recheck } = useFormContext();
  const fid = id ?? name;
  const error = errors[name];
  return (
    <>
      <select
        {...rest}
        id={fid}
        name={name}
        data-rule="select"
        data-required={required}
        aria-required={required || undefined}
        {...errorProps(error, fid)}
        onChange={(e) => recheck(name, e.currentTarget.value, "select", required)}
      >
        {children}
      </select>
      <FieldError id={fid} message={error} />
    </>
  );
}
