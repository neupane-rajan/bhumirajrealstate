'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Edit2,
  Eye,
  EyeOff,
  LayoutGrid,
  LogOut,
  Plus,
  Star,
  Trash2,
  Upload,
} from 'lucide-react';
import { formatPrice } from './PropertyCard';
import { AdminPlotBuilder } from './AdminPlotBuilder';
import type { PlotItem, PlotLayoutRow } from './PlotLayoutMap';

interface Category {
  id: number;
  name: string;
  isPlotProject: boolean;
}

interface Property {
  id: number;
  title: string;
  description: string;
  address: string;
  price: number | null;
  bedrooms: number | null;
  bathrooms: number | null;
  area: string | null;
  images: { image_url: string; publicId?: string }[];
  categoryId: number;
  category?: { id?: number; name: string; isPlotProject?: boolean } | null;
  status?: { name: string } | null;
  isFeatured: boolean;
  isPublished: boolean;
  plots?: PlotItem[];
  plotLayout?: PlotLayoutRow[] | null;
}

interface Inquiry {
  id: number;
  name: string;
  phone: string;
  email: string | null;
  message: string;
  createdAt: string;
  property: { id: number; title: string } | null;
}

const emptyForm = {
  title: '',
  description: '',
  address: '',
  price: '',
  bedrooms: '',
  bathrooms: '',
  area: '',
  categoryId: '' as string | number,
  images: [] as { image_url: string; publicId?: string }[],
  isFeatured: false,
  isPublished: true,
  plots: [] as PlotItem[],
  plotLayout: [] as PlotLayoutRow[],
};

export function AdminDashboard() {
  const router = useRouter();
  const [tab, setTab] = useState<'properties' | 'inquiries'>('properties');
  const [properties, setProperties] = useState<Property[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const [saving, setSaving] = useState(false);
  const [plotModalProp, setPlotModalProp] = useState<Property | null>(null);
  const [modalPlots, setModalPlots] = useState<PlotItem[]>([]);
  const [modalLayout, setModalLayout] = useState<PlotLayoutRow[]>([]);
  const [savingPlots, setSavingPlots] = useState(false);

  async function loadData() {
    setLoading(true);
    try {
      const [propRes, inqRes, catRes] = await Promise.all([
        fetch('/api/properties?all=true'),
        fetch('/api/inquiries'),
        fetch('/api/categories'),
      ]);
      if (propRes.ok) {
        const data = await propRes.json();
        setProperties(data.properties || []);
      }
      if (inqRes.ok) {
        const data = await inqRes.json();
        setInquiries(data.inquiries || []);
      }
      if (catRes.ok) {
        const data = await catRes.json();
        setCategories(data.categories || []);
      }
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  const selectedCategory = categories.find(
    (c) => String(c.id) === String(form.categoryId)
  );
  const isPlotProject = Boolean(selectedCategory?.isPlotProject);
  const isLandOnly =
    isPlotProject ||
    selectedCategory?.name.toLowerCase().includes('land') ||
    false;

  async function handleLogout() {
    await fetch('/api/admin/login', { method: 'DELETE' });
    router.refresh();
  }

  function openNewForm() {
    setEditingId(null);
    setUploadError('');
    const defaultCat =
      categories.find((c) => c.name === 'Single Land') ||
      categories.find((c) => c.isPlotProject) ||
      categories[0];
    setForm({
      ...emptyForm,
      categoryId: defaultCat?.id ?? '',
    });
    setShowForm(true);
  }

  function openEditForm(p: Property) {
    setEditingId(p.id);
    setUploadError('');
    setForm({
      title: p.title,
      description: p.description,
      address: p.address,
      price: p.price !== null ? String(p.price) : '',
      bedrooms: p.bedrooms !== null ? String(p.bedrooms) : '',
      bathrooms: p.bathrooms !== null ? String(p.bathrooms) : '',
      area: p.area || '',
      categoryId: p.categoryId || p.category?.id || categories[0]?.id || '',
      images: p.images || [],
      isFeatured: p.isFeatured,
      isPublished: p.isPublished,
      plots: Array.isArray(p.plots) ? p.plots : [],
      plotLayout: Array.isArray(p.plotLayout) ? p.plotLayout : [],
    });
    setShowForm(true);
  }

  async function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setUploadError('');
    try {
      const fd = new FormData();
      fd.append('file', file);
      const res = await fetch('/api/upload', { method: 'POST', body: fd });
      const data = await res.json();
      if (!res.ok) {
        setUploadError(
          data.error || 'Image upload failed. Check Cloudinary keys.'
        );
        return;
      }
      setForm((prev) => ({
        ...prev,
        images: [
          ...prev.images,
          { image_url: data.url, publicId: data.publicId },
        ],
      }));
    } catch {
      setUploadError('Image upload failed. Please try again.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const payload: Record<string, unknown> = {
        title: form.title,
        description: form.description,
        address: form.address,
        categoryId: form.categoryId ? Number(form.categoryId) : undefined,
        price: form.price.trim() === '' ? null : Number(form.price),
        bedrooms: form.bedrooms.trim() === '' ? null : Number(form.bedrooms),
        bathrooms: form.bathrooms.trim() === '' ? null : Number(form.bathrooms),
        area: form.area.trim() || null,
        images: form.images,
        isFeatured: form.isFeatured,
        isPublished: form.isPublished,
      };

      const url = editingId ? `/api/properties/${editingId}` : '/api/properties';
      const method = editingId ? 'PATCH' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        setShowForm(false);
        await loadData();
      }
    } finally {
      setSaving(false);
    }
  }

  function openPlotModal(p: Property) {
    setPlotModalProp(p);
    setModalPlots(Array.isArray(p.plots) ? p.plots : []);
    setModalLayout(Array.isArray(p.plotLayout) ? p.plotLayout : []);
  }

  async function savePlotModal() {
    if (!plotModalProp) return;
    setSavingPlots(true);
    try {
      const res = await fetch(`/api/properties/${plotModalProp.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          plots: modalPlots,
          plotLayout: modalLayout,
        }),
      });
      if (res.ok) {
        setPlotModalProp(null);
        await loadData();
      }
    } finally {
      setSavingPlots(false);
    }
  }

  async function handleDelete(id: number) {
    if (!confirm('Delete this property?')) return;
    const res = await fetch(`/api/properties/${id}`, { method: 'DELETE' });
    if (res.ok) {
      await loadData();
    }
  }

  async function toggleField(p: Property, field: 'isPublished' | 'isFeatured') {
    const res = await fetch(`/api/properties/${p.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ [field]: !p[field] }),
    });
    if (res.ok) {
      await loadData();
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#1a1a1a]">Admin Panel</h1>
          <p className="text-sm text-slate-500">
            Manage properties, plotting projects, optional pricing, and inquiries.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={openNewForm}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#c40016] px-5 py-2 text-sm font-semibold text-white hover:bg-[#8a000e]"
          >
            <Plus className="h-4 w-4" />
            Add Property
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-6 flex gap-6 border-b border-slate-200">
        <button
          type="button"
          onClick={() => setTab('properties')}
          className={`border-b-2 pb-2.5 text-sm font-semibold ${
            tab === 'properties'
              ? 'border-[#c40016] text-[#c40016]'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          Properties ({properties.length})
        </button>
        <button
          type="button"
          onClick={() => setTab('inquiries')}
          className={`border-b-2 pb-2.5 text-sm font-semibold ${
            tab === 'inquiries'
              ? 'border-[#c40016] text-[#c40016]'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          Inquiries ({inquiries.length})
        </button>
      </div>

      {/* Property Form Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
          <div className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
            <h2 className="text-lg font-bold text-[#1a1a1a]">
              {editingId ? 'Edit Property' : 'Add New Property'}
            </h2>

            <form onSubmit={handleSave} className="mt-5 space-y-5">
              {/* Property Type Selector (Single Land vs Plot Project vs House etc.) */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Property Type *
                </label>
                <div className="mt-2 flex flex-wrap gap-2">
                  {[...categories]
                    .sort((a, b) => {
                      const rank = (c: Category) =>
                        c.isPlotProject ? 0 : c.name === 'Single Land' ? 1 : 2;
                      return rank(a) - rank(b);
                    })
                    .map((cat) => {
                    const active = String(form.categoryId) === String(cat.id);
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() =>
                          setForm({ ...form, categoryId: cat.id })
                        }
                        className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition ${
                          active
                            ? 'border-[#1a1a1a] bg-[#1a1a1a] text-white'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-slate-400'
                        }`}
                      >
                        {cat.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-slate-700">
                    Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.title}
                    onChange={(e) =>
                      setForm({ ...form, title: e.target.value })
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700">
                    Address / Location *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.address}
                    onChange={(e) =>
                      setForm({ ...form, address: e.target.value })
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700">
                    Price (Optional — blank = Contact for Price)
                  </label>
                  <input
                    type="number"
                    value={form.price}
                    onChange={(e) =>
                      setForm({ ...form, price: e.target.value })
                    }
                    placeholder="e.g. 2500000"
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>

                {!isLandOnly && (
                  <>
                    <div>
                      <label className="block text-xs font-medium text-slate-700">
                        Bedrooms
                      </label>
                      <input
                        type="number"
                        value={form.bedrooms}
                        onChange={(e) =>
                          setForm({ ...form, bedrooms: e.target.value })
                        }
                        className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-700">
                        Bathrooms
                      </label>
                      <input
                        type="number"
                        value={form.bathrooms}
                        onChange={(e) =>
                          setForm({ ...form, bathrooms: e.target.value })
                        }
                        className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                      />
                    </div>
                  </>
                )}

                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-slate-700">
                    Total Area / Size
                  </label>
                  <input
                    type="text"
                    value={form.area}
                    onChange={(e) => setForm({ ...form, area: e.target.value })}
                    placeholder="e.g. 10 Kattha or 2400 sq ft"
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-slate-700">
                    Description
                  </label>
                  <textarea
                    rows={3}
                    value={form.description}
                    onChange={(e) =>
                      setForm({ ...form, description: e.target.value })
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-slate-700">
                    Images
                  </label>
                  <div className="mt-1 flex flex-wrap items-center gap-3">
                    <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100">
                      <Upload className="h-4 w-4" />
                      {uploading ? 'Uploading...' : 'Upload Image'}
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                      />
                    </label>
                    <span className="text-xs text-slate-500">
                      {form.images.length} image(s) attached
                    </span>
                  </div>
                  {uploadError && (
                    <p className="mt-1.5 text-xs font-medium text-red-600">
                      {uploadError}
                    </p>
                  )}
                  {form.images.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-2">
                      {form.images.map((img, idx) => (
                        <div key={idx} className="relative">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={img.image_url}
                            alt=""
                            className="h-16 w-16 rounded-lg object-cover"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              setForm((prev) => ({
                                ...prev,
                                images: prev.images.filter((_, i) => i !== idx),
                              }))
                            }
                            className="absolute -right-1.5 -top-1.5 rounded-full bg-red-600 px-1.5 text-xs text-white"
                          >
                            ×
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {isPlotProject && (
                  <p className="rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-600 sm:col-span-2">
                    Save this Plot Project first, then click the{' '}
                    <strong>Plot Layout</strong> button in the Actions column to
                    add plots and roads.
                  </p>
                )}

                <div className="flex items-center gap-6 sm:col-span-2">
                  <label className="flex items-center gap-2 text-sm text-slate-700">
                    <input
                      type="checkbox"
                      checked={form.isPublished}
                      onChange={(e) =>
                        setForm({ ...form, isPublished: e.target.checked })
                      }
                    />
                    Published
                  </label>
                  <label className="flex items-center gap-2 text-sm text-slate-700">
                    <input
                      type="checkbox"
                      checked={form.isFeatured}
                      onChange={(e) =>
                        setForm({ ...form, isFeatured: e.target.checked })
                      }
                    />
                    Featured
                  </label>
                </div>
              </div>

              <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="rounded-full border border-slate-300 px-5 py-2 text-sm font-medium text-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-full bg-[#c40016] px-6 py-2 text-sm font-semibold text-white hover:bg-[#8a000e] disabled:opacity-60"
                >
                  {saving ? 'Saving...' : 'Save Property'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Dedicated Plot Layout Modal */}
      {plotModalProp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
          <div className="max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-widest text-[#c40016]">
                  Plot Layout Manager
                </p>
                <h2 className="mt-0.5 text-lg font-bold text-[#1a1a1a]">
                  {plotModalProp.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setPlotModalProp(null)}
                className="rounded-full border border-slate-200 px-3 py-1 text-xs font-medium text-slate-600 hover:bg-slate-50"
              >
                Close
              </button>
            </div>

            <AdminPlotBuilder
              plots={modalPlots}
              layout={modalLayout}
              onChange={(plots, layout) => {
                setModalPlots(plots);
                setModalLayout(layout);
              }}
            />

            <div className="mt-5 flex justify-end gap-3 border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={() => setPlotModalProp(null)}
                className="rounded-full border border-slate-300 px-5 py-2 text-sm font-medium text-slate-700"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={savePlotModal}
                disabled={savingPlots}
                className="rounded-full bg-[#c40016] px-6 py-2 text-sm font-semibold text-white hover:bg-[#8a000e] disabled:opacity-60"
              >
                {savingPlots ? 'Saving...' : 'Save Plot Layout'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Content */}
      {loading ? (
        <p className="mt-8 text-sm text-slate-500">Loading...</p>
      ) : tab === 'properties' ? (
        <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3">Property</th>
                <th className="px-4 py-3">Type</th>
                <th className="px-4 py-3">Price</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {properties.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3">
                    <p className="font-semibold text-[#1a1a1a]">{p.title}</p>
                    <p className="text-xs text-slate-500">
                      {p.address}
                      {p.plots && p.plots.length > 0
                        ? ` · ${p.plots.length} plots`
                        : ''}
                    </p>
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-600">
                    {p.category?.name || 'Property'}
                  </td>
                  <td className="px-4 py-3 font-medium text-[#c40016]">
                    {formatPrice(p.price)}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => toggleField(p, 'isPublished')}
                        title="Toggle Published"
                        className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium ${
                          p.isPublished
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {p.isPublished ? (
                          <Eye className="h-3.5 w-3.5" />
                        ) : (
                          <EyeOff className="h-3.5 w-3.5" />
                        )}
                        {p.isPublished ? 'Published' : 'Draft'}
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleField(p, 'isFeatured')}
                        title="Toggle Featured"
                        className={`rounded-md p-1 ${
                          p.isFeatured
                            ? 'bg-amber-100 text-amber-600'
                            : 'text-slate-400 hover:bg-slate-100'
                        }`}
                      >
                        <Star className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      {p.category?.isPlotProject && (
                        <button
                          type="button"
                          onClick={() => openPlotModal(p)}
                          title="Manage Plot Layout"
                          className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-[#1a1a1a] hover:border-[#c40016] hover:text-[#c40016]"
                        >
                          <LayoutGrid className="h-3.5 w-3.5" />
                          Plot Layout
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => openEditForm(p)}
                        className="rounded-md p-1.5 text-slate-600 hover:bg-slate-100"
                      >
                        <Edit2 className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(p.id)}
                        className="rounded-md p-1.5 text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="mt-6 space-y-3">
          {inquiries.length === 0 ? (
            <p className="text-sm text-slate-500">No inquiries yet.</p>
          ) : (
            inquiries.map((inq) => (
              <div
                key={inq.id}
                className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-semibold text-[#1a1a1a]">
                    {inq.name} —{' '}
                    <span className="text-[#c40016]">{inq.phone}</span>
                  </p>
                  <span className="text-xs text-slate-400">
                    {new Date(inq.createdAt).toLocaleString()}
                  </span>
                </div>
                {inq.property && (
                  <p className="mt-1 text-xs font-medium text-slate-500">
                    Property: {inq.property.title}
                  </p>
                )}
                <p className="mt-2 text-sm text-slate-700">{inq.message}</p>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
