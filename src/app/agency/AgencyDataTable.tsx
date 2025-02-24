import React from "react";
import { DataTable, DataTableRowEditCompleteEvent } from "primereact/datatable";
import { Column, ColumnEditorOptions } from "primereact/column";
import { InputText } from "primereact/inputtext";
import { Checkbox } from "primereact/checkbox";
import { generateClient } from "aws-amplify/api";
import type { Schema } from "../../../amplify/data/resource";
import { SeverityType } from "@/components/Toast/Basic";

const client = generateClient<Schema>();

interface Agency {
  id: string;
  agencyId: string;
  name: string;
  email: string;
  abn: string;
  phone: string;
  address: string;
  isBranch: boolean;
  parentAgencyId?: string;
}

interface AgencyDataTableProps {
  setToastMessage: (message: string) => void;
  setToastSeverity: (severity: SeverityType) => void;
  setShowToast: (show: boolean) => void;
  agencies: Agency[];
}

export default function AgencyDataTable({
  setToastMessage,
  setToastSeverity,
  setShowToast,
  agencies,
}: AgencyDataTableProps) {
  const onRowEditComplete = async (e: DataTableRowEditCompleteEvent) => {
    if (!agencies) return;

    let { newData } = e;

    try {
      const agencyToUpdate = {
        agencyId: newData.agencyId,
        name: newData.name,
        email: newData.email,
        abn: newData.abn,
        phone: newData.phone,
        address: newData.address,
        isBranch: newData.isBranch,
        parentAgencyId: newData.parentAgencyId,
      };

      console.log("Updating agency:", agencyToUpdate);

      const { errors } = await client.models.Agency.update(agencyToUpdate);

      if (errors) {
        console.error("Errors updating agency:", errors);
        setToastMessage("Error updating Agency");
        setToastSeverity(SeverityType.ERROR);
        setShowToast(false);
        setTimeout(() => setShowToast(true), 0);
        return;
      }

      // Reset toast state first
      setShowToast(false);
      setToastMessage("");

      // Then set new toast values in next tick
      setTimeout(() => {
        setToastMessage("Agency updated successfully!");
        setToastSeverity(SeverityType.SUCCESS);
        setShowToast(true);
      }, 100);
    } catch (error) {
      console.error("Error in onRowEditComplete:", error);
      setShowToast(false);
      setToastMessage("");
      setTimeout(() => {
        setToastMessage("Error updating Agency");
        setToastSeverity(SeverityType.ERROR);
        setShowToast(true);
      }, 100);
    }
  };

  const textEditor = (options: ColumnEditorOptions) => {
    return (
      <InputText
        type="text"
        value={options.value}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          options.editorCallback!(e.target.value)
        }
      />
    );
  };

  const booleanEditor = (options: ColumnEditorOptions) => {
    return (
      <Checkbox
        checked={options.value}
        onChange={(e) => options.editorCallback!(e.checked)}
      />
    );
  };

  const booleanTemplate = (rowData: Agency) => {
    return <Checkbox checked={rowData.isBranch} disabled />;
  };

  return (
    <div className="card p-fluid mt-4 rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
      <div className="border-b border-stroke px-6.5 py-4 dark:border-strokedark">
        <h3 className="font-medium text-black dark:text-white">Agencies</h3>
      </div>
      <DataTable
        value={agencies}
        editMode="row"
        dataKey="agencyId"
        onRowEditComplete={onRowEditComplete}
        tableStyle={{ minWidth: "50rem" }}
      >
        <Column
          field="name"
          header="Name"
          editor={(options) => textEditor(options)}
          style={{ width: "15%" }}
        ></Column>
        <Column
          field="email"
          header="Email"
          editor={(options) => textEditor(options)}
          style={{ width: "15%" }}
        ></Column>
        <Column
          field="phone"
          header="Phone"
          editor={(options) => textEditor(options)}
          style={{ width: "15%" }}
        ></Column>
        <Column
          field="abn"
          header="ABN"
          editor={(options) => textEditor(options)}
          style={{ width: "15%" }}
        ></Column>
        <Column
          field="address"
          header="Address"
          editor={(options) => textEditor(options)}
          style={{ width: "20%" }}
        ></Column>
        <Column
          field="isBranch"
          header="Is Branch?"
          body={booleanTemplate}
          editor={(options) => booleanEditor(options)}
          style={{ width: "10%" }}
        ></Column>
        <Column
          rowEditor
          headerStyle={{ width: "10%", minWidth: "8rem" }}
          bodyStyle={{ textAlign: "center" }}
        ></Column>
      </DataTable>
    </div>
  );
}
