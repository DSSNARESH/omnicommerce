import { useCallback, useEffect, useState } from "react";
import { 
  getTemplates,
  createTemplate as apiCreateTemplate,
  updateTemplate as apiUpdateTemplate,
  deleteTemplate as apiDeleteTemplate,
} from "../data/mockData";
import type { ExportTemplate, FieldMapping } from "../types";

export function useTemplates() {
  const [templates, setTemplates] = useState<ExportTemplate[]>([]);
  const [loading, setLoading] = useState(true);

  // Load templates on mount
  useEffect(() => {
    loadTemplatesFromAPI();
  }, []);

  const loadTemplatesFromAPI = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getTemplates();
      setTemplates(data || []);
    } catch (error) {
      console.error('Error loading templates:', error);
      setTemplates([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const addTemplate = useCallback(
    async (data: {
      name: string;
      platform: string;
      fieldMappings: FieldMapping[];
    }) => {
      try {
        const newTemplate = await apiCreateTemplate(data);
        if (newTemplate) {
          setTemplates((prev) => [...prev, newTemplate]);
          return newTemplate;
        }
      } catch (error) {
        console.error('Error adding template:', error);
      }
      return null;
    },
    [],
  );

  const updateTemplate = useCallback(async (updated: ExportTemplate) => {
    try {
      const success = await apiUpdateTemplate(updated.id, updated);
      if (success) {
        setTemplates((prev) =>
          prev.map((t) => (t.id === updated.id ? updated : t))
        );
      }
    } catch (error) {
      console.error('Error updating template:', error);
    }
  }, []);

  const deleteTemplate = useCallback(async (id: string) => {
    try {
      const success = await apiDeleteTemplate(id);
      if (success) {
        setTemplates((prev) => prev.filter((t) => t.id !== id));
      }
    } catch (error) {
      console.error('Error deleting template:', error);
    }
  }, []);

  return { 
    templates, 
    addTemplate, 
    updateTemplate, 
    deleteTemplate,
    loading,
    refresh: loadTemplatesFromAPI,
  };
}
