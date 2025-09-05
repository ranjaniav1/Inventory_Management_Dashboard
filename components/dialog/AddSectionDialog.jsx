"use client";

import { Plus } from "lucide-react";

import { toast } from "react-hot-toast";
import CustomDialog from "../common/CustomDialog";
import DynamicForm from "../common/CustomForm";

export default function AddSectionDialog({ section, onCreated }) {
  const config = tableConfigs[section];

  const handleSubmit = async (data) => {
    try {
      const apiFn = createApis[section];
      if (!apiFn) {
        toast.error(`No API available for ${section}`);
        return;
      }

      const result = await apiFn(data);
      toast.success(`${section.slice(0, -1)} created successfully`);
      onCreated?.(result); // so parent can refresh list
    } catch (err) {
      console.error(err);
      toast.error("Failed to create record");
    }
  };

  return (
    <CustomDialog
      triggerText={`Add to ${section}`}
      triggerIcon={Plus}
      title={`Add New ${section.slice(0, -1)}`}
      triggerVariant="primary"
    >
      <DynamicForm formFields={config?.formFields || []} onSubmit={handleSubmit} />
    </CustomDialog>
  );
}
