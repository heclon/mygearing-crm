import React, { useRef } from "react";
import { Button } from "primereact/button";
import { Toast } from "primereact/toast";

export enum SeverityType {
  SUCCESS = "success",
  INFO = "info",
  WARN = "warn",
  ERROR = "error",
}

export default function Basic(
  item: string,
  severity: SeverityType,
  summary: string,
) {
  const toast = useRef<Toast>(null);

  const capitalized = severity.charAt(0).toUpperCase() + severity.slice(1);

  const show = () => {
    toast.current?.show({
      severity: severity,
      summary: capitalized,
      detail: `${item} successfully`,
    });
  };

  return (
    <div className="card justify-content-center flex">
      <Toast ref={toast} />
      <Button onClick={show} label="Show" />
    </div>
  );
}
