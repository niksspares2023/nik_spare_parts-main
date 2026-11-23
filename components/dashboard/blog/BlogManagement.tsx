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
import { DataTable } from "@/components/layout/DataTable";
import { useBlog } from "@/hooks/use-blog";
import { Pencil, Trash2, Plus, FileText } from "lucide-react";
import MediaPicker from "../media/MediaPicker";
import TiptapEditor from "@/components/layout/TiptapEditor";

type MediaItem = {
  id: string;
  url: string;
  name: string;
  size: number;
  type: string;
};

type Blog = {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string;
  published: boolean;
  mediaStorageId?: string | null;
  image?: MediaItem | null;
  createdAt: Date;
};

export default function BlogManagement() {
  const {
    blogs,
    isLoading,
    isError,
    createBlog,
    deleteBlog,
    updateBlog,
  } = useBlog();

  const [openCreate, setOpenCreate] = useState(false);

  const [createTitle, setCreateTitle] = useState("");
  const [createExcerpt, setCreateExcerpt] = useState("");
  const [createContent, setCreateContent] = useState("");
  const [createPublished, setCreatePublished] = useState(false);
  const [createMedia, setCreateMedia] = useState<MediaItem | null>(null);

  const [editBlog, setEditBlog] = useState<Blog | null>(null);

  const [editTitle, setEditTitle] = useState("");
  const [editExcerpt, setEditExcerpt] = useState("");
  const [editContent, setEditContent] = useState("");
  const [editPublished, setEditPublished] = useState(false);
  const [editMedia, setEditMedia] = useState<MediaItem | null>(null);

  const resetCreateForm = () => {
    setCreateTitle("");
    setCreateExcerpt("");
    setCreateContent("");
    setCreatePublished(false);
    setCreateMedia(null);
  };

  const handleCreate = async () => {
    try {
      await createBlog.mutateAsync({
        title: createTitle,
        excerpt: createExcerpt || null,
        content: createContent,
        published: createPublished,
        mediaStorageId: createMedia?.id ?? null,
      });

      resetCreateForm();
      setOpenCreate(false);
    } catch (_error) {}
  };

  const handleUpdate = async () => {
    try {
      if (!editBlog) return;

      await updateBlog.mutateAsync({
        id: editBlog.id,
        title: editTitle,
        excerpt: editExcerpt || null,
        content: editContent,
        published: editPublished,
        mediaStorageId: editMedia?.id ?? null,
      });

      setEditBlog(null);
    } catch (_error) {}
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteBlog.mutateAsync(id);
    } catch (_error) {}
  };

  const openEditDialog = (blog: Blog) => {
    setEditBlog(blog);
    setEditTitle(blog.title);
    setEditExcerpt(blog.excerpt ?? "");
    setEditContent(blog.content);
    setEditPublished(blog.published);
    setEditMedia(blog.image ?? null);
  };

  const columns = useMemo<ColumnDef<Blog>[]>(
    () => [
      {
        accessorKey: "image",
        header: "Image",
        cell: ({ row }) =>
          row.original.image?.url ? (
            <img
              src={row.original.image.url}
              alt={row.original.title}
              className="size-10 rounded-md object-cover border"
            />
          ) : (
            <div className="size-10 rounded-md border flex items-center justify-center bg-muted">
              <FileText className="size-4 text-muted-foreground" />
            </div>
          ),
        enableSorting: false,
        enableHiding: false,
      },
      {
        accessorKey: "title",
        header: "Title",
        cell: ({ row }) => (
          <span className="font-medium max-w-[200px] truncate block">
            {row.original.title}
          </span>
        ),
      },
      {
        accessorKey: "excerpt",
        header: "Excerpt",
        cell: ({ row }) => (
          <span className="max-w-[250px] truncate block text-muted-foreground">
            {row.original.excerpt ?? "—"}
          </span>
        ),
        enableSorting: false,
      },
      {
        accessorKey: "published",
        header: "Status",
        cell: ({ row }) => (
          <Badge variant={row.original.published ? "default" : "secondary"}>
            {row.original.published ? "Published" : "Draft"}
          </Badge>
        ),
      },
      {
        accessorKey: "createdAt",
        header: "Date",
        cell: ({ row }) => (
          <span className="text-sm text-muted-foreground whitespace-nowrap">
            {new Date(row.original.createdAt).toLocaleDateString("en-US", {
              year: "numeric",
              month: "short",
              day: "numeric",
            })}
          </span>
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
              disabled={deleteBlog.isPending}
            >
              <Trash2 className="size-4" />
            </Button>
          </div>
        ),
        enableSorting: false,
        enableHiding: false,
      },
    ],
    [deleteBlog.isPending],
  );

  return (
    <Card className="shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between">
        <div className="space-y-1">
          <CardTitle className="text-2xl font-bold">Blog Posts</CardTitle>
          <CardDescription>
            Create and manage your blog posts here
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
              <span className="lg:block hidden">Add Blog Post</span>
            </Button>
          </DialogTrigger>

          <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-3xl">
            <DialogHeader>
              <DialogTitle>Add New Blog Post</DialogTitle>
              <DialogDescription>
                Write your blog post content below
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4 pt-4">
              <div className="space-y-2">
                <Label>Blog Title</Label>
                <Input
                  placeholder="Enter blog post title"
                  value={createTitle}
                  onChange={(e) => setCreateTitle(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label>Excerpt (short description)</Label>
                <Textarea
                  placeholder="Brief summary of the blog post"
                  value={createExcerpt}
                  onChange={(e) => setCreateExcerpt(e.target.value)}
                  rows={2}
                />
              </div>

              <div className="space-y-2">
                <Label>Content</Label>
                <TiptapEditor
                  content={createContent}
                  onChange={setCreateContent}
                  placeholder="Start writing your blog post..."
                />
              </div>

              <div className="flex items-center gap-3">
                <Switch
                  id="create-published"
                  checked={createPublished}
                  onCheckedChange={setCreatePublished}
                />
                <Label htmlFor="create-published">Publish</Label>
              </div>

              <div className="space-y-2">
                <Label>Featured Image</Label>
                <MediaPicker
                  selectedId={createMedia?.id}
                  onSelect={(media) => setCreateMedia(media)}
                />
              </div>

              <Button
                onClick={handleCreate}
                className="w-full"
                disabled={createBlog.isPending}
              >
                {createBlog.isPending ? "Creating..." : "Create Blog Post"}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </CardHeader>

      <CardContent>
        {isError ? (
          <div className="py-10 text-center text-destructive">
            Failed to load blog posts
          </div>
        ) : (
          <DataTable
            columns={columns}
            data={blogs}
            isLoading={isLoading}
            searchable
            searchPlaceholder="Search by title or excerpt..."
            showColumnToggle
          />
        )}
      </CardContent>

      <Dialog
        open={!!editBlog}
        onOpenChange={(open) => {
          if (!open) setEditBlog(null);
        }}
      >
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-3xl">
          <DialogHeader>
            <DialogTitle>Edit Blog Post</DialogTitle>
            <DialogDescription>
              Update your blog post
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 pt-4">
            <div className="space-y-2">
              <Label>Blog Title</Label>
              <Input
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label>Excerpt (short description)</Label>
              <Textarea
                value={editExcerpt}
                onChange={(e) => setEditExcerpt(e.target.value)}
                rows={2}
              />
            </div>

            <div className="space-y-2">
              <Label>Content</Label>
              <TiptapEditor
                content={editContent}
                onChange={setEditContent}
                placeholder="Start writing your blog post..."
              />
            </div>

            <div className="flex items-center gap-3">
              <Switch
                id="edit-published"
                checked={editPublished}
                onCheckedChange={setEditPublished}
              />
              <Label htmlFor="edit-published">Publish</Label>
            </div>

            <div className="space-y-2">
              <Label>Featured Image</Label>
              <MediaPicker
                selectedId={editMedia?.id}
                onSelect={(media) => setEditMedia(media)}
              />
            </div>

            <Button
              onClick={handleUpdate}
              className="w-full"
              disabled={updateBlog.isPending}
            >
              {updateBlog.isPending ? "Updating..." : "Update Blog Post"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </Card>
  );
}
