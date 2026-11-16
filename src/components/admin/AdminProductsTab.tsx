import React, { useState } from 'react';
import { Plus, Search, Edit3, Trash2, Check, X, Upload, Image as ImageIcon, Sparkles, AlertCircle } from 'lucide-react';
import { Product } from '../../types/supabase';
import { saveProduct, deleteProduct, uploadProductImage } from '../../services/productService';
import { compressImage } from '../../utils/imageCompressor';
import { formatINR } from '../../utils/sareeUtils';

interface AdminProductsTabProps {
  products: Product[];
  onRefresh: () => void;
  onSelectProductPreview: (code: string) => void;
}

export const AdminProductsTab: React.FC<AdminProductsTabProps> = ({
  products,
  onRefresh,
  onSelectProductPreview,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Form State
  const [formCode, setFormCode] = useState('');
  const [formName, setFormName] = useState('');
  const [formCategory, setFormCategory] = useState('Silk Sarees');
  const [formPrice, setFormPrice] = useState<number | ''>('');
  const [formFabric, setFormFabric] = useState('');
  const [formDescription, setFormDescription] = useState('');
  const [formColor, setFormColor] = useState('');
  const [formWeave, setFormWeave] = useState('');
  const [formInStock, setFormInStock] = useState(true);
  const [formImages, setFormImages] = useState<string[]>([]);
  const [thumbnailIdx, setThumbnailIdx] = useState(0);

  const [uploading, setUploading] = useState(false);
  const [uploadStats, setUploadStats] = useState<string>('');
  const [saving, setSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string>('');

  const categories = ['All', 'Silk Sarees', 'Half Sarees', 'Blouses', 'Checked Sarees', 'Zari & Brocade', 'Bridal'];

  const filteredProducts = products.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCat = selectedCategory === 'All' || p.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  const handleOpenAddModal = () => {
    setEditingProduct(null);
    // Auto suggest next code
    const highestNum = products.reduce((max, p) => {
      const match = p.code.match(/NL-(\d+)/i);
      return match ? Math.max(max, parseInt(match[1])) : max;
    }, 14);
    const nextCode = `NL-${String(highestNum + 1).padStart(3, '0')}`;

    setFormCode(nextCode);
    setFormName('');
    setFormCategory('Silk Sarees');
    setFormPrice('');
    setFormFabric('Pure Mulberry Silk (3-Ply)');
    setFormDescription('');
    setFormColor('');
    setFormWeave('Interlocked Pit Loom Korvai');
    setFormInStock(true);
    setFormImages([]);
    setThumbnailIdx(0);
    setUploadStats('');
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (product: Product) => {
    setEditingProduct(product);
    setFormCode(product.code);
    setFormName(product.name);
    setFormCategory(product.category);
    setFormPrice(product.price);
    setFormFabric(product.fabric);
    setFormDescription(product.description);
    setFormColor(product.color || '');
    setFormWeave(product.weave || '');
    setFormInStock(product.in_stock);
    const imgs = product.images && product.images.length > 0 ? product.images : [product.thumbnail_url];
    setFormImages(imgs);
    const thumbIndex = imgs.findIndex((img) => img === product.thumbnail_url);
    setThumbnailIdx(thumbIndex >= 0 ? thumbIndex : 0);
    setUploadStats('');
    setIsModalOpen(true);
  };

  const handleImageFilesSelected = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploading(true);
    setUploadStats('Compressing in browser to 100-200 KB...');

    const uploadedUrls: string[] = [];
    const statsList: string[] = [];

    try {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        // 1. Compress in-browser to 100-200KB
        const result = await compressImage(file, 100, 200);
        statsList.push(`${result.originalSizeKB}KB → ${result.compressedSizeKB}KB`);

        // 2. Upload compressed file
        const url = await uploadProductImage(result.file);
        uploadedUrls.push(url);
      }

      setFormImages((prev) => [...prev, ...uploadedUrls]);
      setUploadStats(`Compressed & uploaded ${uploadedUrls.length} image(s) (${statsList.join(', ')})`);
    } catch (err: any) {
      alert(`Image upload error: ${err.message}`);
    } finally {
      setUploading(false);
    }
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formCode || !formName || formPrice === '') return;

    setSaving(true);
    const thumbUrl = formImages[thumbnailIdx] || formImages[0] || '/assets/images/saree_bridal_crimson_1794303954929.jpg';

    try {
      await saveProduct({
        id: editingProduct?.id,
        code: formCode.trim().toUpperCase(),
        name: formName.trim(),
        category: formCategory,
        price: Number(formPrice),
        description: formDescription.trim(),
        fabric: formFabric.trim(),
        color: formColor.trim(),
        weave: formWeave.trim(),
        images: formImages.length > 0 ? formImages : [thumbUrl],
        thumbnail_url: thumbUrl,
        in_stock: formInStock,
      });

      setStatusMessage(`Saved ${formCode} successfully! Updated on storefront.`);
      setTimeout(() => setStatusMessage(''), 3000);
      setIsModalOpen(false);
      onRefresh();
    } catch (err: any) {
      alert(`Failed to save: ${err.message}`);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (product: Product) => {
    if (confirm(`Are you sure you want to delete ${product.code} - ${product.name}?`)) {
      await deleteProduct(product.id);
      onRefresh();
    }
  };

  const handleToggleStock = async (product: Product) => {
    await saveProduct({
      ...product,
      in_stock: !product.in_stock,
    });
    onRefresh();
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Action Header */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-white p-4 sm:p-6 rounded-xl sm:rounded-2xl border border-[#dce6e4] shadow-xs">
        <div>
          <h3 className="font-display text-lg sm:text-xl lg:text-2xl font-semibold tracking-[-0.01em] text-[#0f2022]">
            Atelier Catalog <span className="num">({products.length} pieces)</span>
          </h3>
          <span className="text-xs text-[#4f6769] mt-1 block">
            Upload new weaves, update pricing, manage stock, and edit showroom pieces.
          </span>
        </div>

        <button
          onClick={handleOpenAddModal}
          className="min-h-[44px] px-6 py-2 rounded-full bg-[#0f3a3d] hover:bg-[#165156] text-white text-xs font-semibold uppercase tracking-[0.1em] shadow-md shadow-[#0f3a3d]/25 flex items-center justify-center gap-2 cursor-pointer transition-all w-full sm:w-auto shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Piece</span>
        </button>
      </div>

      {statusMessage && (
        <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs font-semibold flex items-center gap-2 animate-in fade-in">
          <Check className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{statusMessage}</span>
        </div>
      )}

      {/* Search & Category Filter */}
      <div className="flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#587274] absolute left-4 top-3.5" />
          <input
            type="text"
            placeholder="Search code, title, or fabric..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full min-h-[44px] pl-12 pr-4 py-2 rounded-xl bg-white border border-[#c7d8d6] text-sm text-[#0f2022] focus:outline-none focus:border-[#0f3a3d]"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`min-h-[44px] px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#0f3a3d] text-white shadow-xs'
                  : 'bg-white text-[#2d484a] border border-[#c7d8d6] hover:bg-[#ebf1f0]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Product List Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
        {filteredProducts.map((p) => (
          <div
            key={p.id}
            className="bg-white rounded-xl sm:rounded-2xl border border-[#dce6e4] p-4 flex flex-col justify-between shadow-xs hover:shadow-md transition-shadow"
          >
            <div>
              <div className="flex items-start gap-3 mb-3">
                <div
                  onClick={() => onSelectProductPreview(p.code)}
                  className="w-16 h-20 sm:w-20 sm:h-24 rounded-lg sm:rounded-xl overflow-hidden bg-[#091f21] shrink-0 border border-[#c7d8d6] relative group cursor-pointer"
                  title="Click to view public product page"
                >
                  <img
                    src={p.thumbnail_url || (p.images && p.images[0])}
                    alt={p.name}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform"
                    referrerPolicy="no-referrer"
                  />
                  <span className="num absolute bottom-1 right-1 px-1 rounded bg-black/75 text-xs leading-tight text-[#e4c47e] font-mono">
                    {p.images?.length || 1}
                  </span>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-mono text-xs font-bold text-[#0f3a3d] bg-[#ebf1f0] px-2 py-1 rounded border border-[#c7d8d6] tracking-[0.02em] whitespace-nowrap">
                      {p.code}
                    </span>
                    <button
                      onClick={() => handleToggleStock(p)}
                      className={`text-xs font-semibold px-2 py-1 rounded-full transition-colors cursor-pointer whitespace-nowrap ${
                        p.in_stock
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-rose-100 text-rose-800'
                      }`}
                    >
                      {p.in_stock ? 'In Stock' : 'Out of Stock'}
                    </button>
                  </div>

                  <h4
                    onClick={() => onSelectProductPreview(p.code)}
                    className="text-sm font-semibold text-[#0f2022] truncate hover:text-[#0f3a3d] cursor-pointer"
                    title={p.name}
                  >
                    {p.name}
                  </h4>

                  <span className="text-xs text-[#4f6769] block truncate mt-1">
                    {p.fabric}
                  </span>

                  <span className="num text-sm font-bold text-[#0f3a3d] mt-1 block whitespace-nowrap">
                    {formatINR(p.price)}
                  </span>
                </div>
              </div>
            </div>

            {/* Actions Row */}
            <div className="pt-3 border-t border-[#e5eceb] flex items-center justify-between gap-2">
              <button
                onClick={() => onSelectProductPreview(p.code)}
                className="min-h-[36px] text-xs text-[#9b7832] hover:text-[#0f3a3d] font-medium cursor-pointer"
              >
                View Live Page →
              </button>

              <div className="flex items-center gap-1">
                <button
                  onClick={() => handleOpenEditModal(p)}
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center p-2 rounded-lg text-[#3c5254] hover:bg-[#ebf1f0] hover:text-[#0f3a3d] transition-colors cursor-pointer"
                  aria-label="Edit product"
                >
                  <Edit3 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDelete(p)}
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center p-2 rounded-lg text-[#6a8385] hover:bg-rose-50 hover:text-rose-700 transition-colors cursor-pointer"
                  aria-label="Delete product"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Modal */}
      {isModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setIsModalOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-xs overflow-y-auto animate-in fade-in"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-2xl border border-[#c7d8d6] max-h-[94vh] sm:max-h-[92vh] overflow-y-auto space-y-4"
          >
            <div className="flex items-center justify-between border-b border-[#e5eceb] pb-3">
              <div>
                <h3 className="font-display text-lg sm:text-xl font-semibold tracking-[-0.01em] text-[#0f2022]">
                  {editingProduct ? `Edit Piece (${editingProduct.code})` : 'Add New Heirloom Piece'}
                </h3>
                <span className="num text-xs text-[#4f6769] mt-1 block">
                  Images auto-compressed to 100–200 KB in browser to preserve cloud storage.
                </span>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center p-2 rounded-full hover:bg-[#ebf1f0] text-[#2d484a] cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-4">
              {/* Image Upload Area with Drag-and-Drop */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#2d484a] mb-1">
                  Product Images (Multi-upload & Browser Compression)
                </label>

                <div className="border-2 border-dashed border-[#c7d8d6] hover:border-[#0f3a3d] rounded-xl sm:rounded-2xl p-4 sm:p-6 text-center bg-[#f4f7f7] cursor-pointer transition-colors relative">
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={(e) => handleImageFilesSelected(e.target.files)}
                    className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                    disabled={uploading}
                  />
                  <div className="space-y-1 pointer-events-none">
                    <Upload className="w-6 h-6 sm:w-7 sm:h-7 text-[#0f3a3d] mx-auto stroke-1" />
                    <span className="text-xs font-semibold text-[#1e3538] block">
                      Tap or drag photos here to upload
                    </span>
                    <span className="num text-xs text-[#587274] block">
                      Auto-compressed to 100–200 KB · Free tier optimized
                    </span>
                  </div>
                </div>

                {uploading && (
                  <span className="text-xs text-[#0f3a3d] font-medium mt-2 block animate-pulse">
                    Compressing & uploading images...
                  </span>
                )}
                {uploadStats && (
                  <span className="num text-xs text-emerald-700 font-medium mt-1 block">
                    ✓ {uploadStats}
                  </span>
                )}

                {/* Uploaded Images Preview Strip */}
                {formImages.length > 0 && (
                  <div className="mt-3">
                    <span className="text-xs text-[#4f6769] block mb-1">
                      Select primary thumbnail (checkmark marks active):
                    </span>
                    <div className="flex items-center gap-2 overflow-x-auto pb-2">
                      {formImages.map((img, idx) => (
                        <div
                          key={idx}
                          onClick={() => setThumbnailIdx(idx)}
                          className={`relative w-14 h-18 sm:w-16 sm:h-20 rounded-lg overflow-hidden border-2 cursor-pointer shrink-0 ${
                            thumbnailIdx === idx
                              ? 'border-[#0f3a3d] ring-2 ring-[#0f3a3d]/40'
                              : 'border-[#c7d8d6] opacity-80'
                          }`}
                        >
                          <img
                            src={img}
                            alt={`Preview ${idx + 1}`}
                            className="w-full h-full object-cover object-top"
                          />
                          {thumbnailIdx === idx && (
                            <span className="absolute top-1 right-1 p-1 rounded-full bg-[#0f3a3d] text-white">
                              <Check className="w-3 h-3" />
                            </span>
                          )}
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              const updated = formImages.filter((_, i) => i !== idx);
                              setFormImages(updated);
                              if (thumbnailIdx >= updated.length) setThumbnailIdx(0);
                            }}
                            className="absolute bottom-1 left-1 p-1 rounded bg-black/60 text-white hover:bg-rose-700"
                            aria-label="Remove image"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Code & Name */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#2d484a] mb-1">
                    Product Code *
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="e.g. NL-014"
                    value={formCode}
                    onChange={(e) => setFormCode(e.target.value)}
                    className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-[#c7d8d6] text-xs font-mono font-bold text-[#0f3a3d] focus:outline-none focus:border-[#0f3a3d]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#2d484a] mb-1">
                    Product Name *
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="e.g. Rudraksha Korvai Kanchipuram"
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-[#c7d8d6] text-xs text-[#0f2022] focus:outline-none focus:border-[#0f3a3d]"
                  />
                </div>
              </div>

              {/* Category & Price */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#2d484a] mb-1">
                    Category *
                  </label>
                  <select
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value)}
                    className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-[#c7d8d6] text-xs text-[#0f2022] focus:outline-none focus:border-[#0f3a3d] bg-white"
                  >
                    <option value="Silk Sarees">Silk Sarees</option>
                    <option value="Bridal">Bridal</option>
                    <option value="Half Sarees">Half Sarees</option>
                    <option value="Blouses">Blouses</option>
                    <option value="Checked Sarees">Checked Sarees</option>
                    <option value="Zari & Brocade">Zari & Brocade</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#2d484a] mb-1">
                    Price in INR (₹) *
                  </label>
                  <input
                    required
                    type="number"
                    min="100"
                    placeholder="78000"
                    value={formPrice}
                    onChange={(e) => setFormPrice(e.target.value ? Number(e.target.value) : '')}
                    className="num w-full min-h-[44px] px-3 py-2 rounded-xl border border-[#c7d8d6] text-xs font-bold text-[#0f3a3d] focus:outline-none focus:border-[#0f3a3d]"
                  />
                </div>
              </div>

              {/* Fabric & Color */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#2d484a] mb-1">
                    Fabric Composition
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Pure Mulberry Silk (3-Ply)"
                    value={formFabric}
                    onChange={(e) => setFormFabric(e.target.value)}
                    className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-[#c7d8d6] text-xs text-[#0f2022] focus:outline-none focus:border-[#0f3a3d]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#2d484a] mb-1">
                    Colorway & Weave
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Temple Crimson & Gold"
                    value={formColor}
                    onChange={(e) => setFormColor(e.target.value)}
                    className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-[#c7d8d6] text-xs text-[#0f2022] focus:outline-none focus:border-[#0f3a3d]"
                  />
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#2d484a] mb-1">
                  Description & Craft Notes
                </label>
                <textarea
                  rows={2}
                  placeholder="Details of zari karats, korvai border, motifs, and drape characteristics..."
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[#c7d8d6] text-xs text-[#0f2022] focus:outline-none focus:border-[#0f3a3d] resize-none"
                />
              </div>

              {/* In-Stock Toggle */}
              <div className="flex items-center gap-3 p-3 rounded-xl bg-[#f4f7f7] border border-[#dce6e4]">
                <input
                  type="checkbox"
                  id="inStockCheck"
                  checked={formInStock}
                  onChange={(e) => setFormInStock(e.target.checked)}
                  className="w-4 h-4 text-[#0f3a3d] rounded border-[#c7d8d6] focus:ring-[#0f3a3d] cursor-pointer"
                />
                <label htmlFor="inStockCheck" className="text-xs font-medium text-[#1e3538] cursor-pointer">
                  In Stock (Available for WhatsApp purchase and showroom dispatch)
                </label>
              </div>

              {/* Submit Buttons */}
              <div className="pt-3 flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-end gap-2 sm:gap-3 border-t border-[#e5eceb]">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="w-full sm:w-auto min-h-[44px] px-4 py-2 rounded-full text-xs font-semibold border border-[#c7d8d6] text-[#2d484a] hover:bg-[#ebf1f0] cursor-pointer text-center"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving || uploading}
                  className="w-full sm:w-auto min-h-[44px] px-6 py-2 rounded-full bg-[#0f3a3d] hover:bg-[#165156] text-white text-xs font-semibold uppercase tracking-[0.1em] shadow-md shadow-[#0f3a3d]/25 transition-all disabled:opacity-50 cursor-pointer text-center"
                >
                  {saving ? 'Saving...' : 'Save & Publish'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
