"use client";

import { useState, useRef } from "react";
import Papa from "papaparse";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Upload, FileText, CheckCircle2, AlertCircle, Download } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { bulkCreateCategories } from "@/actions/category";
import { Badge } from "@/components/ui/badge";

type Result = {
  created: number;
  skipped: string[];
} | null;

export default function CategoryCsvUploadDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const queryClient = useQueryClient();

  const [parsedNames, setParsedNames] = useState<string[]>([]);
  const [fileName, setFileName] = useState("");
  const [error, setError] = useState("");
  const [importing, setImporting] = useState(false);
  const [result, setResult] = useState<Result>(null);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setError("");
    setResult(null);
    setFileName(file.name);

    Papa.parse(file, {
      header: false,
      skipEmptyLines: true,
      complete: (results) => {
        const names: string[] = [];

        for (const row of results.data) {
          const vals = row as string[];
          const first = vals[0]?.trim();
          if (
            first &&
            first.toLowerCase() !== "name" &&
            first.length >= 3
          ) {
            names.push(first);
          }
        }

        if (names.length === 0) {
          setError(
            "No valid category names found. Each row must have a name (min 3 chars).",
          );
          return;
        }

        setParsedNames(names);
      },
      error: () => {
        setError("Failed to parse CSV file. Please check the format.");
      },
    });
  };

  const handleImport = async () => {
    setImporting(true);
    setError("");

    try {
      const res = await bulkCreateCategories(parsedNames);
      if (res.success) {
        setResult(res.data ?? { created: 0, skipped: [] });
        queryClient.invalidateQueries({ queryKey: ["categories"] });
      } else {
        setError(res.message);
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setImporting(false);
    }
  };

  const sampleCSV = `name
Engine Parts
Hydraulic Parts
Transmission Parts
Electrical Components
Tires & Tubes
Filters & Fluids`;

  const handleDownloadSample = () => {
    const blob = new Blob([sampleCSV], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "sample-categories.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleReset = () => {
    setParsedNames([]);
    setFileName("");
    setError("");
    setResult(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleClose = () => {
    handleReset();
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Import Categories from CSV</DialogTitle>
          <DialogDescription className="flex items-center justify-between">
            <span>Upload a CSV file with one category name per row.</span>
            <button
              type="button"
              onClick={handleDownloadSample}
              className="inline-flex items-center gap-1 text-xs text-red-500 hover:text-red-600 font-medium shrink-0"
            >
              <Download className="size-3" />
              Sample CSV
            </button>
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 pt-2">
          {/* File picker */}
          {!parsedNames.length && !result && (
            <div
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed rounded-xl p-8 text-center cursor-pointer hover:border-muted-foreground/50 transition-colors"
            >
              <Upload className="size-8 mx-auto mb-3 text-muted-foreground" />
              <p className="text-sm font-medium">
                {fileName || "Click to upload CSV"}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                One category name per row
              </p>
              <input
                ref={fileInputRef}
                type="file"
                accept=".csv"
                className="hidden"
                onChange={handleFile}
              />
            </div>
          )}

          {/* Error */}
          {error && (
            <div className="flex items-start gap-2 text-sm text-red-500 bg-red-50 dark:bg-red-950/20 rounded-lg p-3">
              <AlertCircle className="size-4 mt-0.5 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Preview */}
          {parsedNames.length > 0 && !result && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium">
                  {parsedNames.length} categor{parsedNames.length === 1 ? "y" : "ies"} found
                </p>
                <Button variant="ghost" size="sm" onClick={handleReset}>
                  Change file
                </Button>
              </div>
              <div className="max-h-40 overflow-y-auto rounded-lg border p-2 space-y-1">
                {parsedNames.slice(0, 20).map((name, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 text-sm px-2 py-1 rounded hover:bg-muted/50"
                  >
                    <FileText className="size-3.5 text-muted-foreground shrink-0" />
                    <span>{name}</span>
                  </div>
                ))}
                {parsedNames.length > 20 && (
                  <p className="text-xs text-muted-foreground px-2 pt-1 border-t">
                    ...and {parsedNames.length - 20} more
                  </p>
                )}
              </div>
              <Button
                onClick={handleImport}
                disabled={importing}
                className="w-full"
              >
                {importing
                  ? "Importing..."
                  : `Import ${parsedNames.length} categor${parsedNames.length === 1 ? "y" : "ies"}`}
              </Button>
            </div>
          )}

          {/* Result */}
          {result && (
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm text-green-600 bg-green-50 dark:bg-green-950/20 rounded-lg p-3">
                <CheckCircle2 className="size-4 shrink-0" />
                <span>
                  {result.created > 0
                    ? `${result.created} categor${result.created === 1 ? "y" : "ies"} created successfully.`
                    : "No new categories to create."}
                </span>
              </div>
              {result.skipped.length > 0 && (
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground">
                    Skipped ({result.skipped.length} already exist):
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {result.skipped.map((name, i) => (
                      <Badge key={i} variant="secondary" className="text-xs">
                        {name}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
              <Button onClick={handleClose} className="w-full">
                Done
              </Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
