import { useCallback, useState } from "react";
import { MOCK_TEMPLATES } from "../data/mockData";
import type { ExportTemplate, FieldMapping } from "../types";

const LS_KEY = "omnicommerce_templates";

function load(): ExportTemplate[] {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (!raw) {
      save(MOCK_TEMPLATES);
      return MOCK_TEMPLATES;
    }
    return JSON.parse(raw) as ExportTemplate[];
  } catch {
    return MOCK_TEMPLATES;
  }
}

function save(templates: ExportTemplate[]) {
  try {
    localStorage.setItem(LS_KEY, JSON.stringify(templates));
  } catch {}
}

export function useTemplates() {
  const [templates, setTemplates] = useState<ExportTemplate[]>(() => load());

  const addTemplate = useCallback(
    (data: {
      name: string;
      platform: string;
      fieldMappings: FieldMapping[];
    }) => {
      const t: ExportTemplate = {
        ...data,
        id: crypto.randomUUID(),
        createdAt: Date.now(),
      };
      setTemplates((prev) => {
        const next = [...prev, t];
        save(next);
        return next;
      });
      return t;
    },
    [],
  );

  const updateTemplate = useCallback((updated: ExportTemplate) => {
    setTemplates((prev) => {
      const next = prev.map((t) => (t.id === updated.id ? updated : t));
      save(next);
      return next;
    });
  }, []);

  const deleteTemplate = useCallback((id: string) => {
    setTemplates((prev) => {
      const next = prev.filter((t) => t.id !== id);
      save(next);
      return next;
    });
  }, []);

  return { templates, addTemplate, updateTemplate, deleteTemplate };
}
