"use client";
import { useMemo, useState } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { DataTable } from "@/components/layout/DataTable";
import { useCategory } from "@/hooks/use-category";
import { Pencil, Trash2, Plus, ImageIcon, Upload } from "lucide-react";
import MediaPicker from "../media/MediaPicker";
import CategoryCsvUploadDialog from "./CategoryCsvUploadDialog";

type MediaItem = {
  id: string;
  url: string;
  name: string;
  size: number;
  type: string;
};

type Category = {
  id: string;
  name: string;
  slug: string;
  mediaStorageId?: string | null;
  image?: MediaItem | null;
  products?: any;
};

export default function CategoryManagement() {
  const {
    categories,
    isLoading,
    isError,
    createCategory,
    deleteCategory,
    updateCategory,
  } = useCategory();

  const [openCreate, setOpenCreate] = useState(false);
  const [openCsvUpload, setOpenCsvUpload] = useState(false);

  const [createName, setCreateName] = useState("");
  const [createMedia, setCreateMedia] = useState<MediaItem | null>(null);

  const [editCategory, setEditCategory] = useState<Category | null>(null);
  const [editName, setEditName] = useState("");
  const [editMedia, setEditMedia] = useState<MediaItem | null>(null);

  const handleCreate = async () => {
    try {
      await createCategory.mutateAsync({
        name: createName,
        mediaStorageId: createMedia?.id ?? null,
      } as any);

      setCreateName("");
      setCreateMedia(null);
      setOpenCreate(false);
    } catch (_error) {}
  };

  const handleUpdate = async () => {
    try {
      if (!editCategory) return;

      await updateCategory.mutateAsync({
        id: editCategory.id,
        name: editName,
        mediaStorageId: editMedia?.id ?? null,
      } as any);

      setEditCategory(null);
      setEditName("");
      setEditMedia(null);
    } catch (_error) {}
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteCategory.mutateAsync(id);
    } catch (_error) {}
  };

  const openEdit = (category: Category) => {
    setEditCategory(category);
    setEditName(category.name);
    setEditMedia(category.image ?? null);
  };

  const columns = useMemo<ColumnDef<Category>[]>(
    () => [
      {
        accessorKey: "image",
        header: "Image",
        cell: ({ row }) =>
          row.original.image?.url ? (
            <img
              src={row.original.image.url}
              alt={row.original.name}
              className="size-10 rounded-md object-cover border"
            />
          ) : (
            <div className="size-10 rounded-md border flex items-center justify-center bg-muted">
              <ImageIcon className="size-4 text-muted-foreground" />
            </div>
          ),
        enableSorting: false,
        enableHiding: false,
      },
      {
        accessorKey: "name",
        header: "Name",
        cell: ({ row }) => (
          <span className="font-medium">{row.original.name}</span>
        ),
      },
      {
        accessorKey: "slug",
        header: "Slug",
        cell: ({ row }) => (
          <Badge variant="secondary">{row.original.slug}</Badge>
        ),
      },
      {
        accessorKey: "products",
        header: "Products",
        cell: ({ row }) => (
          <span>{row.original.products?.length ?? 0}</span>
        ),
        enableSorting: false,
      },
      {
        id: "actions",
        header: "",
        cell: ({ row }) => (
          <div className="text-right flex items-center justify-end gap-2" data-no-row-click>
            <Button
              variant="outline"
              size="icon"
              onClick={() => openEdit(row.original)}
            >
              <Pencil className="size-4" />
            </Button>
            <Button
              variant="destructive"
              size="icon"
              onClick={() => handleDelete(row.original.id)}
              disabled={deleteCategory.isPending}
            >
              <Trash2 className="size-4" />
            </Button>
          </div>
        ),
        enableSorting: false,
        enableHiding: false,
      },
    ],
    [deleteCategory.isPending],
  );

  return (
    <Card className="shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between">
        <div className="space-y-1">
          <CardTitle className="text-2xl font-bold">Categories</CardTitle>
          <CardDescription>Manage your product categories here</CardDescription>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            className="gap-2"
            onClick={() => setOpenCsvUpload(true)}
          >
            <Upload className="size-4" />
            <span className="lg:block hidden">Upload CSV</span>
          </Button>

          <Dialog open={openCreate} onOpenChange={setOpenCreate}>
            <DialogTrigger asChild>
              <Button className="gap-2">
                <Plus className="size-4" />
                <span className="lg:block hidden">Create Category</span>
              </Button>
            </DialogTrigger>

            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create New Category</DialogTitle>
              </DialogHeader>

              <div className="space-y-4 pt-4">
                <div className="space-y-2">
                  <Label>Category Name</Label>
                  <Input
                    placeholder="Enter category name"
                    value={createName}
                    onChange={(e) => setCreateName(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Category Image</Label>
                  <MediaPicker
                    selectedId={createMedia?.id}
                    onSelect={(media) => setCreateMedia(media)}
                  />
                </div>

                <Button
                  onClick={handleCreate}
                  className="w-full"
                  disabled={createCategory.isPending}
                >
                  {createCategory.isPending ? "Creating..." : "Create Category"}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>

      <CardContent>
        {isError ? (
          <div className="py-10 text-center text-destructive">
            Failed to load categories
          </div>
        ) : (
          <DataTable
            columns={columns}
            data={categories}
            isLoading={isLoading}
            searchable
            searchPlaceholder="Search by name or slug..."
            showColumnToggle
          />
        )}
      </CardContent>

      <Dialog
        open={!!editCategory}
        onOpenChange={(open) => {
          if (!open) {
            setEditCategory(null);
            setEditMedia(null);
          }
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Category</DialogTitle>
          </DialogHeader>

          <div className="space-y-4 pt-4">
            <div className="space-y-2">
              <Label>Category Name</Label>
              <Input
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label>Category Image</Label>
              <MediaPicker
                selectedId={editMedia?.id}
                onSelect={(media) => setEditMedia(media)}
              />
            </div>

            <Button
              onClick={handleUpdate}
              className="w-full"
              disabled={updateCategory.isPending}
            >
              {updateCategory.isPending ? "Updating..." : "Update Category"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <CategoryCsvUploadDialog
        open={openCsvUpload}
        onOpenChange={setOpenCsvUpload}
      />
    </Card>
  );
}
