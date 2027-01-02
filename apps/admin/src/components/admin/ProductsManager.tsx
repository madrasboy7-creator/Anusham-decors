"use client";

import { Eye, EyeOff, Pencil, Plus, Trash2, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import {
  deleteProductCategoryAction,
  deleteProductItemAction,
  upsertProductCategoryAction,
  upsertProductItemAction,
} from "@/app/actions/admin";
import type { ProductCategory, ProductItem, SpecItem } from "@/lib/types";
import { slugify } from "@/lib/validation";
import { ImageUploader } from "./ImageUploader";
import { SpecListEditor } from "./SpecListEditor";
import { ToastBanner } from "./ToastBanner";

export function ProductsManager({
  initialCategories,
  initialProducts,
}: {
  initialCategories: ProductCategory[];
  initialProducts: ProductItem[];
}) {
  const router = useRouter();
  const [tab, setTab] = useState<"categories" | "products">("categories");
  const [filterCategoryId, setFilterCategoryId] = useState<string>("all");
  const [status, setStatus] = useState<{ type: "success" | "error"; message: string } | null>(null);
  const [saving, setSaving] = useState(false);

  // Category Form State
  const [editingCat, setEditingCat] = useState<{
    id?: string;
    name: string;
    short_name: string;
    slug: string;
    catalogue_page: 1 | 2;
    description: string;
    specifications: SpecItem[];
    cover_image_url: string;
    cover_image_alt: string;
    storage_path: string | null;
    related_service_slug: string;
    is_featured: boolean;
    sort_order: number;
    is_published: boolean;
  } | null>(null);

  // Product Item Form State
  const [editingProd, setEditingProd] = useState<{
    id?: string;
    category_id: string;
    title: string;
    slug: string;
    caption: string;
    description: string;
    specifications: SpecItem[];
    image_url: string;
    thumbnail_url: string;
    image_alt: string;
    storage_path: string | null;
    sort_order: number;
    is_published: boolean;
  } | null>(null);

  const [confirmDelete, setConfirmDelete] = useState<{
    kind: "category" | "product";
    id: string;
    label: string;
  } | null>(null);

  const categoryMap = useMemo(
    () => new Map(initialCategories.map((c) => [c.id, c])),
    [initialCategories]
  );

  const filteredProducts = useMemo(() => {
    if (filterCategoryId === "all") return initialProducts;
    return initialProducts.filter((p) => p.category_id === filterCategoryId);
  }, [initialProducts, filterCategoryId]);

  const productCountByCat = useMemo(() => {
    const map = new Map<string, number>();
    for (const p of initialProducts) {
      map.set(p.category_id, (map.get(p.category_id) || 0) + 1);
    }
    return map;
  }, [initialProducts]);

  async function saveCategory(e: React.FormEvent) {
    e.preventDefault();
    if (!editingCat) return;
    setSaving(true);
    setStatus(null);
    const res = await upsertProductCategoryAction({
      ...editingCat,
      slug: editingCat.slug || slugify(editingCat.name),
      short_name: editingCat.short_name || null,
      description: editingCat.description || null,
      cover_image_url: editingCat.cover_image_url || null,
      cover_image_alt: editingCat.cover_image_alt || null,
      related_service_slug: editingCat.related_service_slug || null,
    });
    setSaving(false);
    if (!res.ok) {
      setStatus({ type: "error", message: res.error || "Could not save category." });
      return;
    }
    setEditingCat(null);
    setStatus({ type: "success", message: "Category saved and live website refreshed." });
    router.refresh();
  }

  async function saveProduct(e: React.FormEvent) {
    e.preventDefault();
    if (!editingProd) return;
    setSaving(true);
    setStatus(null);
    const res = await upsertProductItemAction({
      ...editingProd,
      slug: editingProd.slug || slugify(editingProd.title),
      caption: editingProd.caption || null,
      description: editingProd.description || null,
      thumbnail_url: editingProd.thumbnail_url || editingProd.image_url,
    });
    setSaving(false);
    if (!res.ok) {
      setStatus({ type: "error", message: res.error || "Could not save product." });
      return;
    }
    setEditingProd(null);
    setStatus({ type: "success", message: "Product saved and live website refreshed." });
    router.refresh();
  }

  async function executeDelete() {
    if (!confirmDelete) return;
    setSaving(true);
    setStatus(null);
    const res =
      confirmDelete.kind === "category"
        ? await deleteProductCategoryAction(confirmDelete.id)
        : await deleteProductItemAction(confirmDelete.id);
    setSaving(false);
    setConfirmDelete(null);
    if (!res.ok) {
      setStatus({ type: "error", message: res.error || "Delete failed." });
      return;
    }
    setStatus({ type: "success", message: `${confirmDelete.label} deleted.` });
    router.refresh();
  }

  async function toggleCategoryPublish(cat: ProductCategory) {
    const res = await upsertProductCategoryAction({
      id: cat.id,
      slug: cat.slug,
      name: cat.name,
      short_name: cat.short_name,
      catalogue_page: cat.catalogue_page,
      description: cat.description,
      specifications: cat.specifications || [],
      cover_image_url: cat.cover_image_url,
      cover_image_alt: cat.cover_image_alt,
      storage_path: cat.storage_path,
      related_service_slug: cat.related_service_slug,
      is_featured: cat.is_featured,
      sort_order: cat.sort_order,
      is_published: !cat.is_published,
    });
    if (!res.ok) {
      setStatus({ type: "error", message: res.error || "Update failed." });
      return;
    }
    setStatus({
      type: "success",
      message: `${cat.name} ${cat.is_published ? "hidden from" : "published to"} public site.`,
    });
    router.refresh();
  }

  async function toggleProductPublish(prod: ProductItem) {
    const res = await upsertProductItemAction({
      id: prod.id,
      category_id: prod.category_id,
      slug: prod.slug,
      title: prod.title,
      caption: prod.caption,
      description: prod.description,
      specifications: prod.specifications || [],
      image_url: prod.image_url,
      thumbnail_url: prod.thumbnail_url || prod.image_url,
      image_alt: prod.image_alt,
      storage_path: prod.storage_path,
      is_partial_asset: prod.is_partial_asset,
      sort_order: prod.sort_order,
      is_published: !prod.is_published,
    });
    if (!res.ok) {
      setStatus({ type: "error", message: res.error || "Update failed." });
      return;
    }
    setStatus({
      type: "success",
      message: `${prod.title} ${prod.is_published ? "unpublished" : "published"}.`,
    });
    router.refresh();
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-[#4c6a24]">
            Catalogue Management
          </p>
          <h1 className="mt-1 font-display text-4xl font-normal text-[#1f2817]">
            Products &amp; Categories
          </h1>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() =>
              setEditingCat({
                name: "",
                short_name: "",
                slug: "",
                catalogue_page: 1,
                description: "",
                specifications: [],
                cover_image_url: "",
                cover_image_alt: "",
                storage_path: null,
                related_service_slug: "",
                is_featured: false,
                sort_order: initialCategories.length + 1,
                is_published: true,
              })
            }
            className="inline-flex items-center gap-1.5 rounded-sm border border-[#326009] px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-[#1f2817] hover:bg-[#f0efe4]"
          >
            <Plus className="h-3.5 w-3.5" />
            New Category
          </button>
          <button
            type="button"
            onClick={() => {
              const firstCatId =
                filterCategoryId !== "all"
                  ? filterCategoryId
                  : initialCategories[0]?.id || "";
              setEditingProd({
                category_id: firstCatId,
                title: "",
                slug: "",
                caption: "",
                description: "",
                specifications: [],
                image_url: "",
                thumbnail_url: "",
                image_alt: "",
                storage_path: null,
                sort_order: initialProducts.length + 1,
                is_published: true,
              });
            }}
            className="inline-flex items-center gap-1.5 rounded-sm bg-[#326009] px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-[#f8f7f0] hover:bg-[#4c6a24]"
          >
            <Plus className="h-3.5 w-3.5" />
            New Product Photo
          </button>
        </div>
      </div>

      <ToastBanner status={status} onDismiss={() => setStatus(null)} />

      {/* Tabs */}
      <div className="flex gap-2 border-b border-[#1f2817]/12">
        <button
          type="button"
          onClick={() => setTab("categories")}
          className={`border-b-2 px-4 py-2.5 text-xs font-medium uppercase tracking-[0.14em] transition ${
            tab === "categories"
              ? "border-[#326009] text-[#1f2817]"
              : "border-transparent text-[#56614a] hover:text-[#1f2817]"
          }`}
        >
          Categories ({initialCategories.length})
        </button>
        <button
          type="button"
          onClick={() => setTab("products")}
          className={`border-b-2 px-4 py-2.5 text-xs font-medium uppercase tracking-[0.14em] transition ${
            tab === "products"
              ? "border-[#326009] text-[#1f2817]"
              : "border-transparent text-[#56614a] hover:text-[#1f2817]"
          }`}
        >
          Product Designs ({initialProducts.length})
        </button>
      </div>

      {/* Categories Table */}
      {tab === "categories" ? (
        <div className="overflow-x-auto rounded-sm border border-[#1f2817]/10 bg-[#ffffff]">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[#1f2817]/10 bg-[#f8f7f0] text-[0.68rem] uppercase tracking-[0.15em] text-[#56614a]">
              <tr>
                <th className="px-4 py-3">Order</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Page</th>
                <th className="px-4 py-3">Photos</th>
                <th className="px-4 py-3">Featured</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1f2817]/8">
              {initialCategories.map((cat) => (
                <tr key={cat.id} className="hover:bg-[#f8f7f0]/50">
                  <td className="px-4 py-3 text-xs text-[#56614a]">{cat.sort_order}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      {cat.cover_image_url ? (
                        <img
                          src={cat.cover_image_url}
                          alt={cat.cover_image_alt || cat.name}
                          className="h-10 w-14 rounded-sm border border-[#1f2817]/10 object-cover"
                        />
                      ) : null}
                      <div>
                        <p className="font-medium text-[#1f2817]">{cat.name}</p>
                        <p className="text-xs text-[#56614a]">/{cat.slug}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-xs">Page {cat.catalogue_page}</td>
                  <td className="px-4 py-3 text-xs">
                    <button
                      type="button"
                      onClick={() => {
                        setFilterCategoryId(cat.id);
                        setTab("products");
                      }}
                      className="underline underline-offset-4 hover:text-[#326009]"
                    >
                      {productCountByCat.get(cat.id) || 0} photos
                    </button>
                  </td>
                  <td className="px-4 py-3 text-xs">
                    {cat.is_featured ? "Featured" : "—"}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-block rounded-sm px-2 py-0.5 text-[0.68rem] uppercase tracking-[0.1em] ${
                        cat.is_published
                          ? "bg-[#b3d38e] text-[#214006]"
                          : "bg-[#eef0e5] text-[#56614a]"
                      }`}
                    >
                      {cat.is_published ? "Published" : "Hidden"}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        type="button"
                        onClick={() => toggleCategoryPublish(cat)}
                        aria-label={cat.is_published ? "Hide category" : "Publish category"}
                        className="rounded-sm border border-[#1f2817]/15 p-1.5 text-[#56614a] hover:border-[#326009]"
                      >
                        {cat.is_published ? (
                          <EyeOff className="h-3.5 w-3.5" />
                        ) : (
                          <Eye className="h-3.5 w-3.5" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setEditingCat({
                            id: cat.id,
                            name: cat.name,
                            short_name: cat.short_name || "",
                            slug: cat.slug,
                            catalogue_page: cat.catalogue_page,
                            description: cat.description || "",
                            specifications: Array.isArray(cat.specifications)
                              ? cat.specifications
                              : [],
                            cover_image_url: cat.cover_image_url || "",
                            cover_image_alt: cat.cover_image_alt || "",
                            storage_path: cat.storage_path,
                            related_service_slug: cat.related_service_slug || "",
                            is_featured: cat.is_featured,
                            sort_order: cat.sort_order,
                            is_published: cat.is_published,
                          })
                        }
                        aria-label="Edit category"
                        className="rounded-sm border border-[#1f2817]/15 p-1.5 text-[#1f2817] hover:border-[#326009]"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setConfirmDelete({
                            kind: "category",
                            id: cat.id,
                            label: `${cat.name} (and its photos)`,
                          })
                        }
                        aria-label="Delete category"
                        className="rounded-sm border border-[#1f2817]/15 p-1.5 text-[#7f2318] hover:border-[#9d3326]"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <label htmlFor="filter-cat" className="text-xs uppercase tracking-[0.12em] text-[#56614a]">
              Category:
            </label>
            <select
              id="filter-cat"
              value={filterCategoryId}
              onChange={(e) => setFilterCategoryId(e.target.value)}
              className="rounded-sm border border-[#1f2817]/18 bg-white px-3 py-1.5 text-sm"
            >
              <option value="all">All Categories ({initialProducts.length})</option>
              {initialCategories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} ({productCountByCat.get(c.id) || 0})
                </option>
              ))}
            </select>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((prod) => (
              <div
                key={prod.id}
                className="flex flex-col overflow-hidden rounded-sm border border-[#1f2817]/10 bg-[#ffffff]"
              >
                <div className="relative aspect-[4/3] bg-[#f0efe4]">
                  <img
                    src={prod.thumbnail_url || prod.image_url}
                    alt={prod.image_alt}
                    className="h-full w-full object-cover"
                  />
                  {!prod.is_published ? (
                    <span className="absolute left-2 top-2 rounded-sm bg-[#1f2817]/85 px-2 py-0.5 text-[0.65rem] uppercase tracking-[0.12em] text-[#f8f7f0]">
                      Hidden
                    </span>
                  ) : null}
                </div>
                <div className="flex flex-1 flex-col p-3.5">
                  <p className="truncate text-sm font-medium text-[#1f2817]">
                    {prod.title}
                  </p>
                  <p className="mt-0.5 truncate text-xs text-[#56614a]">
                    {categoryMap.get(prod.category_id)?.name || "Uncategorized"} · #{prod.sort_order}
                  </p>
                  <div className="mt-3 flex items-center justify-end gap-1.5 border-t border-[#1f2817]/8 pt-2.5">
                    <button
                      type="button"
                      onClick={() => toggleProductPublish(prod)}
                      aria-label={prod.is_published ? "Hide product" : "Publish product"}
                      className="rounded-sm border border-[#1f2817]/15 p-1.5 text-[#56614a] hover:border-[#326009]"
                    >
                      {prod.is_published ? (
                        <EyeOff className="h-3.5 w-3.5" />
                      ) : (
                        <Eye className="h-3.5 w-3.5" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setEditingProd({
                          id: prod.id,
                          category_id: prod.category_id,
                          title: prod.title,
                          slug: prod.slug,
                          caption: prod.caption || "",
                          description: prod.description || "",
                          specifications: Array.isArray(prod.specifications)
                            ? prod.specifications
                            : [],
                          image_url: prod.image_url,
                          thumbnail_url: prod.thumbnail_url || prod.image_url,
                          image_alt: prod.image_alt,
                          storage_path: prod.storage_path,
                          sort_order: prod.sort_order,
                          is_published: prod.is_published,
                        })
                      }
                      aria-label="Edit product"
                      className="rounded-sm border border-[#1f2817]/15 p-1.5 text-[#1f2817] hover:border-[#326009]"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setConfirmDelete({
                          kind: "product",
                          id: prod.id,
                          label: prod.title,
                        })
                      }
                      aria-label="Delete product"
                      className="rounded-sm border border-[#1f2817]/15 p-1.5 text-[#7f2318] hover:border-[#9d3326]"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Category Modal */}
      {editingCat ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs">
          <form
            onSubmit={saveCategory}
            className="max-h-[90vh] w-full max-w-2xl space-y-4 overflow-y-auto rounded-sm border border-[#1f2817]/15 bg-[#ffffff] p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#1f2817]/10 pb-3">
              <h2 className="font-display text-2xl text-[#1f2817]">
                {editingCat.id ? "Edit Category" : "New Category"}
              </h2>
              <button
                type="button"
                onClick={() => setEditingCat(null)}
                aria-label="Close modal"
                className="p-1 text-[#56614a] hover:text-[#1f2817]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs uppercase tracking-[0.12em]">Name *</label>
                <input
                  required
                  value={editingCat.name}
                  onChange={(e) =>
                    setEditingCat({
                      ...editingCat,
                      name: e.target.value,
                      slug: editingCat.id ? editingCat.slug : slugify(e.target.value),
                    })
                  }
                  className="w-full rounded-sm border border-[#1f2817]/18 bg-white px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs uppercase tracking-[0.12em]">Slug *</label>
                <input
                  required
                  value={editingCat.slug}
                  onChange={(e) => setEditingCat({ ...editingCat, slug: e.target.value })}
                  className="w-full rounded-sm border border-[#1f2817]/18 bg-white px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs uppercase tracking-[0.12em]">Short Label</label>
                <input
                  value={editingCat.short_name}
                  onChange={(e) => setEditingCat({ ...editingCat, short_name: e.target.value })}
                  className="w-full rounded-sm border border-[#1f2817]/18 bg-white px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs uppercase tracking-[0.12em]">Catalogue Page</label>
                <select
                  value={editingCat.catalogue_page}
                  onChange={(e) =>
                    setEditingCat({
                      ...editingCat,
                      catalogue_page: Number(e.target.value) === 2 ? 2 : 1,
                    })
                  }
                  className="w-full rounded-sm border border-[#1f2817]/18 bg-white px-3 py-2 text-sm"
                >
                  <option value={1}>Page 1 — Window Blinds</option>
                  <option value={2}>Page 2 — Decor &amp; Exterior</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs uppercase tracking-[0.12em]">Related Service Slug</label>
                <input
                  value={editingCat.related_service_slug}
                  onChange={(e) =>
                    setEditingCat({ ...editingCat, related_service_slug: e.target.value })
                  }
                  placeholder="e.g. vertical-blinds"
                  className="w-full rounded-sm border border-[#1f2817]/18 bg-white px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs uppercase tracking-[0.12em]">Display Order</label>
                <input
                  type="number"
                  value={editingCat.sort_order}
                  onChange={(e) =>
                    setEditingCat({ ...editingCat, sort_order: Number(e.target.value) })
                  }
                  className="w-full rounded-sm border border-[#1f2817]/18 bg-white px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs uppercase tracking-[0.12em]">Description</label>
              <textarea
                rows={3}
                value={editingCat.description}
                onChange={(e) => setEditingCat({ ...editingCat, description: e.target.value })}
                className="w-full rounded-sm border border-[#1f2817]/18 bg-white px-3 py-2 text-sm"
              />
            </div>

            <ImageUploader
              label="Cover Photograph"
              folder="categories"
              value={editingCat.cover_image_url}
              storagePath={editingCat.storage_path}
              onChange={({ url, path }) =>
                setEditingCat({
                  ...editingCat,
                  cover_image_url: url,
                  storage_path: path,
                })
              }
            />

            <div>
              <label className="mb-1 block text-xs uppercase tracking-[0.12em]">Cover Alt Text</label>
              <input
                value={editingCat.cover_image_alt}
                onChange={(e) =>
                  setEditingCat({ ...editingCat, cover_image_alt: e.target.value })
                }
                className="w-full rounded-sm border border-[#1f2817]/18 bg-white px-3 py-2 text-sm"
              />
            </div>

            <SpecListEditor
              value={editingCat.specifications}
              onChange={(specifications) => setEditingCat({ ...editingCat, specifications })}
            />

            <div className="flex flex-wrap gap-6 pt-2 text-sm">
              <label className="inline-flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={editingCat.is_featured}
                  onChange={(e) =>
                    setEditingCat({ ...editingCat, is_featured: e.target.checked })
                  }
                />
                Feature on Home Page
              </label>
              <label className="inline-flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={editingCat.is_published}
                  onChange={(e) =>
                    setEditingCat({ ...editingCat, is_published: e.target.checked })
                  }
                />
                Published
              </label>
            </div>

            <div className="flex justify-end gap-2 border-t border-[#1f2817]/10 pt-4">
              <button
                type="button"
                onClick={() => setEditingCat(null)}
                className="rounded-sm border border-[#1f2817]/20 px-4 py-2 text-xs uppercase tracking-[0.14em]"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="rounded-sm bg-[#326009] px-5 py-2 text-xs font-medium uppercase tracking-[0.14em] text-[#f8f7f0] disabled:opacity-60"
              >
                {saving ? "Saving..." : "Save Category"}
              </button>
            </div>
          </form>
        </div>
      ) : null}

      {/* Product Modal */}
      {editingProd ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs">
          <form
            onSubmit={saveProduct}
            className="max-h-[90vh] w-full max-w-2xl space-y-4 overflow-y-auto rounded-sm border border-[#1f2817]/15 bg-[#ffffff] p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#1f2817]/10 pb-3">
              <h2 className="font-display text-2xl text-[#1f2817]">
                {editingProd.id ? "Edit Product Design" : "New Product Design"}
              </h2>
              <button
                type="button"
                onClick={() => setEditingProd(null)}
                aria-label="Close modal"
                className="p-1 text-[#56614a] hover:text-[#1f2817]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs uppercase tracking-[0.12em]">Category *</label>
                <select
                  required
                  value={editingProd.category_id}
                  onChange={(e) =>
                    setEditingProd({ ...editingProd, category_id: e.target.value })
                  }
                  className="w-full rounded-sm border border-[#1f2817]/18 bg-white px-3 py-2 text-sm"
                >
                  {initialCategories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs uppercase tracking-[0.12em]">Title *</label>
                <input
                  required
                  value={editingProd.title}
                  onChange={(e) =>
                    setEditingProd({
                      ...editingProd,
                      title: e.target.value,
                      slug: editingProd.id ? editingProd.slug : slugify(e.target.value),
                    })
                  }
                  className="w-full rounded-sm border border-[#1f2817]/18 bg-white px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs uppercase tracking-[0.12em]">Slug *</label>
                <input
                  required
                  value={editingProd.slug}
                  onChange={(e) => setEditingProd({ ...editingProd, slug: e.target.value })}
                  className="w-full rounded-sm border border-[#1f2817]/18 bg-white px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs uppercase tracking-[0.12em]">Lightbox Caption</label>
                <input
                  value={editingProd.caption}
                  onChange={(e) => setEditingProd({ ...editingProd, caption: e.target.value })}
                  className="w-full rounded-sm border border-[#1f2817]/18 bg-white px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs uppercase tracking-[0.12em]">Display Order</label>
                <input
                  type="number"
                  value={editingProd.sort_order}
                  onChange={(e) =>
                    setEditingProd({ ...editingProd, sort_order: Number(e.target.value) })
                  }
                  className="w-full rounded-sm border border-[#1f2817]/18 bg-white px-3 py-2 text-sm"
                />
              </div>
            </div>

            <ImageUploader
              label="Product Photograph *"
              folder="products"
              value={editingProd.image_url}
              storagePath={editingProd.storage_path}
              onChange={({ url, path }) =>
                setEditingProd({
                  ...editingProd,
                  image_url: url,
                  thumbnail_url: url,
                  storage_path: path,
                })
              }
            />

            <div>
              <label className="mb-1 block text-xs uppercase tracking-[0.12em]">Image Alt Text *</label>
              <input
                required
                value={editingProd.image_alt}
                onChange={(e) => setEditingProd({ ...editingProd, image_alt: e.target.value })}
                className="w-full rounded-sm border border-[#1f2817]/18 bg-white px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs uppercase tracking-[0.12em]">Description</label>
              <textarea
                rows={3}
                value={editingProd.description}
                onChange={(e) => setEditingProd({ ...editingProd, description: e.target.value })}
                className="w-full rounded-sm border border-[#1f2817]/18 bg-white px-3 py-2 text-sm"
              />
            </div>

            <SpecListEditor
              value={editingProd.specifications}
              onChange={(specifications) => setEditingProd({ ...editingProd, specifications })}
            />

            <label className="inline-flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={editingProd.is_published}
                onChange={(e) =>
                  setEditingProd({ ...editingProd, is_published: e.target.checked })
                }
              />
              Published
            </label>

            <div className="flex justify-end gap-2 border-t border-[#1f2817]/10 pt-4">
              <button
                type="button"
                onClick={() => setEditingProd(null)}
                className="rounded-sm border border-[#1f2817]/20 px-4 py-2 text-xs uppercase tracking-[0.14em]"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="rounded-sm bg-[#326009] px-5 py-2 text-xs font-medium uppercase tracking-[0.14em] text-[#f8f7f0] disabled:opacity-60"
              >
                {saving ? "Saving..." : "Save Product"}
              </button>
            </div>
          </form>
        </div>
      ) : null}

      {/* Delete Confirmation Modal */}
      {confirmDelete ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4">
          <div className="w-full max-w-md rounded-sm border border-[#1f2817]/15 bg-[#ffffff] p-6 shadow-2xl">
            <h2 className="font-display text-2xl text-[#1f2817]">Confirm Delete</h2>
            <p className="mt-2 text-sm text-[#56614a]">
              Are you sure you want to permanently delete{" "}
              <strong>{confirmDelete.label}</strong>? This action cannot be undone.
            </p>
            <div className="mt-6 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setConfirmDelete(null)}
                className="rounded-sm border border-[#1f2817]/20 px-4 py-2 text-xs uppercase tracking-[0.14em]"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={executeDelete}
                className="rounded-sm bg-[#9d3326] px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-white disabled:opacity-60"
              >
                {saving ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
