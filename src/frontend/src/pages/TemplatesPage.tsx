import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Pencil, Plus, Save, Trash2, X } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useAuth } from "../hooks/useAuth";
import type { useTemplates } from "../hooks/useTemplates";
import type { ExportTemplate, FieldMapping } from "../types";
import { PRODUCT_FIELDS } from "../types";

export type UseTemplatesReturn = ReturnType<typeof useTemplates>;

const PLATFORMS = ["Amazon", "Flipkart", "eBay", "Shopify", "Custom", "Other"];

interface Props {
  templatesHook: UseTemplatesReturn;
}

export function TemplatesPage({ templatesHook }: Props) {
  const { role } = useAuth();
  const isAdmin = role === "admin";
  const { templates, addTemplate, updateTemplate, deleteTemplate } =
    templatesHook;

  const [editTarget, setEditTarget] = useState<ExportTemplate | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [editName, setEditName] = useState("");
  const [editPlatform, setEditPlatform] = useState("Custom");
  const [editMappings, setEditMappings] = useState<FieldMapping[]>([]);
  const [deleteTarget, setDeleteTarget] = useState<ExportTemplate | null>(null);

  const startEdit = (t: ExportTemplate) => {
    setEditTarget(t);
    setIsNew(false);
    setEditName(t.name);
    setEditPlatform(t.platform);
    setEditMappings([...t.fieldMappings]);
  };

  const startNew = () => {
    setEditTarget({
      id: "",
      name: "",
      platform: "Custom",
      fieldMappings: [],
      createdAt: 0,
    });
    setIsNew(true);
    setEditName("");
    setEditPlatform("Custom");
    setEditMappings(
      PRODUCT_FIELDS.map((f) => ({ sourceField: f, targetColumn: f })),
    );
  };

  const cancelEdit = () => {
    setEditTarget(null);
    setIsNew(false);
  };

  const handleSave = () => {
    if (!editName.trim()) {
      toast.error("Template name is required");
      return;
    }
    const mappings = editMappings.filter((m) => m.targetColumn.trim());
    if (isNew) {
      addTemplate({
        name: editName,
        platform: editPlatform,
        fieldMappings: mappings,
      });
      toast.success("Template created");
    } else if (editTarget) {
      updateTemplate({
        ...editTarget,
        name: editName,
        platform: editPlatform,
        fieldMappings: mappings,
      });
      toast.success("Template updated");
    }
    cancelEdit();
  };

  const setTargetColumn = (idx: number, value: string) => {
    setEditMappings((m) =>
      m.map((item, i) => (i === idx ? { ...item, targetColumn: value } : item)),
    );
  };

  if (!isAdmin) {
    return (
      <div className="p-6" data-ocid="templates.page">
        <h1 className="text-xl font-bold mb-4">Export Templates</h1>
        <div className="bg-muted/50 border border-border rounded-lg px-4 py-3 text-sm text-muted-foreground">
          👁 View only — admin access required to manage templates.
        </div>
        <div className="mt-4 grid gap-3">
          {templates.map((t) => (
            <Card key={t.id}>
              <CardContent className="p-4 flex items-center gap-3">
                <div className="flex-1">
                  <p className="text-sm font-semibold">{t.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {t.fieldMappings.length} fields · {t.platform}
                  </p>
                </div>
                <Badge variant="secondary" className="text-[10px]">
                  {t.platform}
                </Badge>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-5 animate-fade-in" data-ocid="templates.page">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold">Export Templates</h1>
          <p className="text-xs text-muted-foreground">
            {templates.length} templates configured
          </p>
        </div>
        {!editTarget && (
          <Button
            size="sm"
            onClick={startNew}
            className="gap-1.5"
            data-ocid="templates.add.button"
          >
            <Plus size={14} /> New Template
          </Button>
        )}
      </div>

      {/* Edit/New Form */}
      {editTarget && (
        <Card className="border-primary/40" data-ocid="templates.edit.panel">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">
              {isNew ? "New Template" : `Edit: ${editTarget.name}`}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label className="text-xs">Template Name</Label>
                <Input
                  className="h-8 text-xs"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  data-ocid="templates.name.input"
                />
              </div>
              <div className="space-y-1">
                <Label className="text-xs">Platform</Label>
                <Select value={editPlatform} onValueChange={setEditPlatform}>
                  <SelectTrigger
                    className="h-8 text-xs"
                    data-ocid="templates.platform.select"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {PLATFORMS.map((p) => (
                      <SelectItem key={p} value={p}>
                        {p}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-medium">Field Mappings</p>
              <p className="text-[11px] text-muted-foreground">
                System field → CSV column name in the export
              </p>
              <div className="space-y-1.5">
                {editMappings.map((m, idx) => (
                  <div key={m.sourceField} className="flex items-center gap-2">
                    <span className="text-[11px] font-mono text-muted-foreground w-24 shrink-0">
                      {m.sourceField}
                    </span>
                    <span className="text-[11px] text-muted-foreground">→</span>
                    <Input
                      className="h-7 text-xs flex-1"
                      value={m.targetColumn}
                      onChange={(e) => setTargetColumn(idx, e.target.value)}
                      placeholder="leave blank to skip"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-2">
              <Button
                size="sm"
                className="gap-1.5 text-xs"
                onClick={handleSave}
                data-ocid="templates.save.button"
              >
                <Save size={12} /> Save Template
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="gap-1.5 text-xs"
                onClick={cancelEdit}
                data-ocid="templates.cancel.button"
              >
                <X size={12} /> Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Template List */}
      <div className="grid gap-3" data-ocid="templates.list">
        {templates.map((t, i) => (
          <Card key={t.id} data-ocid={`templates.item.${i + 1}`}>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold">{t.name}</p>
                    <Badge variant="secondary" className="text-[10px]">
                      {t.platform}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {t.fieldMappings.length} fields mapped
                  </p>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {t.fieldMappings.slice(0, 4).map((m) => (
                      <Badge
                        key={m.sourceField}
                        variant="outline"
                        className="text-[9px]"
                      >
                        {m.sourceField} → {m.targetColumn}
                      </Badge>
                    ))}
                    {t.fieldMappings.length > 4 && (
                      <Badge variant="outline" className="text-[9px]">
                        +{t.fieldMappings.length - 4} more
                      </Badge>
                    )}
                  </div>
                </div>
                <div className="flex gap-1.5 shrink-0">
                  <Button
                    variant="outline"
                    size="sm"
                    className="h-7 px-2"
                    onClick={() => startEdit(t)}
                    data-ocid={`templates.edit_button.${i + 1}`}
                  >
                    <Pencil size={11} />
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="h-7 px-2 text-destructive hover:text-destructive hover:bg-destructive/10"
                    onClick={() => setDeleteTarget(t)}
                    data-ocid={`templates.delete_button.${i + 1}`}
                  >
                    <Trash2 size={11} />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {templates.length === 0 && (
        <div
          className="py-12 text-center text-muted-foreground text-sm"
          data-ocid="templates.empty_state"
        >
          No templates yet. Create your first one.
        </div>
      )}

      <AlertDialog
        open={!!deleteTarget}
        onOpenChange={(o) => {
          if (!o) setDeleteTarget(null);
        }}
      >
        <AlertDialogContent data-ocid="templates.delete.dialog">
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Template?</AlertDialogTitle>
            <AlertDialogDescription>
              <strong>{deleteTarget?.name}</strong> will be permanently deleted.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-ocid="templates.delete.cancel_button">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              data-ocid="templates.delete.confirm_button"
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={() => {
                if (deleteTarget) {
                  deleteTemplate(deleteTarget.id);
                  toast.success("Template deleted");
                  setDeleteTarget(null);
                }
              }}
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
