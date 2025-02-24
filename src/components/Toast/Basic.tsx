import React, { useRef, useEffect } from "react";
import { Toast } from "primereact/toast";

export enum SeverityType {
  SUCCESS = "success",
  INFO = "info",
  WARN = "warn",
  ERROR = "error",
}

interface BasicProps {
  item: string;
  severity: SeverityType;
  summary: string;
}

const Basic = ({ item, severity, summary }: BasicProps) => {
  const toast = useRef<Toast>(null);

  useEffect(() => {
    if (item && toast.current) {
      const capitalized = severity.charAt(0).toUpperCase() + severity.slice(1);

      toast.current.show({
        severity: severity,
        summary: capitalized,
        detail: item,
        life: 3000,
      });
    }
  }, [item, severity, summary]);

  return (
    <div className="card justify-content-center flex">
      <Toast ref={toast} />
    </div>
  );
};

export default Basic;
