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
  show?: boolean;
}

const Basic = ({ item, severity, summary, show = false }: BasicProps) => {
  const toast = useRef<Toast>(null);

  useEffect(() => {
    if (show && toast.current) {
      toast.current.show({
        severity: severity,
        summary: summary,
        detail: item,
        life: 3000,
      });
    }
  }, [show, item, severity, summary]);

  return <Toast ref={toast} />;
};

export default Basic;
