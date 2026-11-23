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
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { DataTable } from "@/components/layout/DataTable";
import { useProduct } from "@/hooks/use-product";
import { useCategory } from "@/hooks/use-category";
import { Pencil, Trash2, Plus, ImageIcon, Package } from "lucide-react";
import MediaPicker from "../media/MediaPicker";

type MediaItem = {
  id: string;
  url: string;
  name: string;
  size: number;
  type: string;
};

type Product = {
  id: string;
  name: string;
  slug: string;
  partNumber: string;
  JCBPartNumber: string;
  OEMPartNumber: string;
  description: string;
  inStock: boolean;
  categoryId: string;
  category?: { id: string; name: string; slug: string } | null;
  mediaStorageId?: string | null;
  image?: MediaItem | null;
};

type Category = {
  id: string;
  name: string;
  slug: string;
};

export default function ProductManagement() {
  const {
    products,
    isLoading,
    isError,
    createProduct,
    deleteProduct,
    updateProduct,
  } = useProduct();

  const { categories } = useCategory();

  const [openCreate, setOpenCreate] = useState(false);

  const [createName, setCreateName] = useState("");
  const [createPartNumber, setCreatePartNumber] = useState("");
  const [createJCB, setCreateJCB] = useState("");
  const [createOEM, setCreateOEM] = useState("");
  const [createDescription, setCreateDescription] = useState("");
  const [createCategoryId, setCreateCategoryId] = useState("");
  const [createInStock, setCreateInStock] = useState(true);
  const [createMedia, setCreateMedia] = useState<MediaItem | null>(null);

  const [editProduct, setEditProduct] = useState<Product | null>(null);

  const [editName, setEditName] = useState("");
  const [editPartNumber, setEditPartNumber] = useState("");
  const [editJCB, setEditJCB] = useState("");
  const [editOEM, setEditOEM] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editCategoryId, setEditCategoryId] = useState("");
  const [editInStock, setEditInStock] = useState(true);
  const [editMedia, setEditMedia] = useState<MediaItem | null>(null);

  const resetCreateForm = () => {
    setCreateName("");
    setCreatePartNumber("");
    setCreateJCB("");
    setCreateOEM("");
    setCreateDescription("");
    setCreateCategoryId("");
    setCreateInStock(true);
    setCreateMedia(null);
  };

  const handleCreate = async () => {
    try {
      await createProduct.mutateAsync({
        name: createName,
        partNumber: createPartNumber,
        JCBPartNumber: createJCB,
        OEMPartNumber: createOEM,
        description: createDescription,
        categoryId: createCategoryId,
        inStock: createInStock,
        mediaStorageId: createMedia?.id ?? null,
      });

      resetCreateForm();
      setOpenCreate(false);
    } catch (_error) {}
  };

  const handleUpdate = async () => {
    try {
      if (!editProduct) return;

      await updateProduct.mutateAsync({
        id: editProduct.id,
        name: editName,
        partNumber: editPartNumber,
        JCBPartNumber: editJCB,
        OEMPartNumber: editOEM,
        description: editDescription,
        categoryId: editCategoryId,
        inStock: editInStock,
        mediaStorageId: editMedia?.id ?? null,
      });

      setEditProduct(null);
    } catch (_error) {}
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteProduct.mutateAsync(id);
    } catch (_error) {}
  };

  const openEditDialog = (product: Product) => {
    setEditProduct(product);
    setEditName(product.name);
    setEditPartNumber(product.partNumber);
    setEditJCB(product.JCBPartNumber);
    setEditOEM(product.OEMPartNumber);
    setEditDescription(product.description);
    setEditCategoryId(product.categoryId);
    setEditInStock(product.inStock);
    setEditMedia(product.image ?? null);
  };

  const columns = useMemo<ColumnDef<Product>[]>(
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
              <Package className="size-4 text-muted-foreground" />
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
        accessorKey: "partNumber",
        header: "Part Number",
        cell: ({ row }) => (
          <code className="rounded bg-muted px-2 py-0.5 text-xs font-mono">
            {row.original.partNumber}
          </code>
        ),
      },
      {
        accessorKey: "category.name",
        header: "Category",
        cell: ({ row }) => (
          <Badge variant="outline">
            {row.original.category?.name ?? "N/A"}
          </Badge>
        ),
      },
      {
        accessorKey: "inStock",
        header: "Stock",
        cell: ({ row }) => (
          <Badge variant={row.original.inStock ? "default" : "destructive"}>
            {row.original.inStock ? "In Stock" : "Out of Stock"}
          </Badge>
        ),
      },
      {
        id: "actions",
        header: "",
        cell: ({ row }) => (
          <div className="text-right flex items-center justify-end gap-2" data-no-row-click>
            <Button
              variant="outline"
              size="icon"
              onClick={() => openEditDialog(row.original)}
            >
              <Pencil className="size-4" />
            </Button>
            <Button
              variant="destructive"
              size="icon"
              onClick={() => handleDelete(row.original.id)}
              disabled={deleteProduct.isPending}
            >
              <Trash2 className="size-4" />
            </Button>
          </div>
        ),
        enableSorting: false,
        enableHiding: false,
      },
    ],
    [deleteProduct.isPending],
  );

  return (
    <Card className="shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between">
        <div className="space-y-1">
          <CardTitle className="text-2xl font-bold">Products</CardTitle>
          <CardDescription>
            Manage your product inventory here
          </CardDescription>
        </div>

        <Dialog
          open={openCreate}
          onOpenChange={(open) => {
            setOpenCreate(open);
            if (!open) resetCreateForm();
          }}
        >
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="size-4" />
              <span className="lg:block hidden">Add Product</span>
            </Button>
          </DialogTrigger>

          <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
            <DialogHeader>
              <DialogTitle>Add New Product</DialogTitle>
              <DialogDescription>
                Fill in the product details below
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4 pt-4">
              <div className="space-y-2">
                <Label>Product Name</Label>
                <Input
                  placeholder="Enter product name"
                  value={createName}
                  onChange={(e) => setCreateName(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Part Number</Label>
                  <Input
                    placeholder="e.g. PN-001"
                    value={createPartNumber}
                    onChange={(e) => setCreatePartNumber(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Category</Label>
                  <Select
                    value={createCategoryId}
                    onValueChange={setCreateCategoryId}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((cat: Category) => (
                        <SelectItem key={cat.id} value={cat.id}>
                          {cat.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>JCB Part Number</Label>
                  <Input
                    placeholder="e.g. JCB-001"
                    value={createJCB}
                    onChange={(e) => setCreateJCB(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label>OEM Part Number</Label>
                  <Input
                    placeholder="e.g. OEM-001"
                    value={createOEM}
                    onChange={(e) => setCreateOEM(e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea
                  placeholder="Enter product description"
                  value={createDescription}
                  onChange={(e) => setCreateDescription(e.target.value)}
                  rows={3}
                />
              </div>

              <div className="flex items-center gap-3">
                <Switch
                  id="create-in-stock"
                  checked={createInStock}
                  onCheckedChange={setCreateInStock}
                />
                <Label htmlFor="create-in-stock">In Stock</Label>
              </div>

              <div className="space-y-2">
                <Label>Product Image</Label>
                <MediaPicker
                  selectedId={createMedia?.id}
                  onSelect={(media) => setCreateMedia(media)}
                />
              </div>

              <Button
                onClick={handleCreate}
                className="w-full"
                disabled={createProduct.isPending}
              >
                {createProduct.isPending ? "Creating..." : "Create Product"}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </CardHeader>

      <CardContent>
        {isError ? (
          <div className="py-10 text-center text-destructive">
            Failed to load products
          </div>
        ) : (
          <DataTable
            columns={columns}
            data={products}
            isLoading={isLoading}
            searchable
            searchPlaceholder="Search by name or part number..."
            showColumnToggle
          />
        )}
      </CardContent>

      <Dialog
        open={!!editProduct}
        onOpenChange={(open) => {
          if (!open) setEditProduct(null);
        }}
      >
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Edit Product</DialogTitle>
            <DialogDescription>
              Update the product details
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 pt-4">
            <div className="space-y-2">
              <Label>Product Name</Label>
              <Input
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Part Number</Label>
                <Input
                  value={editPartNumber}
                  onChange={(e) => setEditPartNumber(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label>Category</Label>
                <Select
                  value={editCategoryId}
                  onValueChange={setEditCategoryId}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((cat: Category) => (
                      <SelectItem key={cat.id} value={cat.id}>
                        {cat.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>JCB Part Number</Label>
                <Input
                  value={editJCB}
                  onChange={(e) => setEditJCB(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label>OEM Part Number</Label>
                <Input
                  value={editOEM}
                  onChange={(e) => setEditOEM(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea
                value={editDescription}
                onChange={(e) => setEditDescription(e.target.value)}
                rows={3}
              />
            </div>

            <div className="flex items-center gap-3">
              <Switch
                id="edit-in-stock"
                checked={editInStock}
                onCheckedChange={setEditInStock}
              />
              <Label htmlFor="edit-in-stock">In Stock</Label>
            </div>

            <div className="space-y-2">
              <Label>Product Image</Label>
              <MediaPicker
                selectedId={editMedia?.id}
                onSelect={(media) => setEditMedia(media)}
              />
            </div>

            <Button
              onClick={handleUpdate}
              className="w-full"
              disabled={updateProduct.isPending}
            >
              {updateProduct.isPending ? "Updating..." : "Update Product"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </Card>
  );
}
