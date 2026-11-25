import React, { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useLocation, useNavigate, Link } from "react-router-dom";
import mediaUpload from "../../Utils/MediaUpload";
import { FaArrowLeft, FaCheckCircle, FaImage } from "react-icons/fa";

export default function UpdateProduct() {
  const location = useLocation();
  const navigate = useNavigate();

  const itemData = location.state || {};

  const [productKey] = useState(itemData.key || "");
  const [productName, setProductName] = useState(itemData.name || "");
  const [productPrice, setProductPrice] = useState(itemData.price || "");
  const [inventoryQuantity, setInventoryQuantity] = useState(
    itemData.inventoryQuantity ?? ""
  );
  const [productCategory, setProductCategory] = useState(itemData.category || "audio");
  const [productDimension, setProductDimension] = useState(itemData.dimensions || "");
  const [productDescription, setProductDescription] = useState(itemData.description || "");
  const [productImages, setProductImages] = useState([]);
  const [featured, setFeatured] = useState(itemData.featured || false);
  const [homeProducts, setHomeProducts] = useState(itemData.homepProduct || false);
  const [availability, setAvailability] = useState(itemData.availability !== false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const backendurl = import.meta.env.VITE_BACKEND_URL;

  async function handleUpdateItem(e) {
    e.preventDefault();
    let updatingImages = itemData.image || [];

    if (productImages.length > 5) {
      toast.error("You can upload a maximum of 5 images.");
      return;
    }

    const token = localStorage.getItem("token");
    if (!token) {
      toast.error("Unauthorized. Please log in.");
      return;
    }

    setIsSubmitting(true);
    try {
      if (productImages.length > 0) {
        const promises = productImages.map((img) => mediaUpload(img));
        updatingImages = await Promise.all(promises);
      }

      const result = await axios.put(
        `${backendurl}/api/product/${productKey}`,
        {
          key: productKey,
          name: productName,
          price: Number(productPrice),
          inventoryQuantity: Number(inventoryQuantity),
          category: productCategory,
          dimensions: productDimension,
          description: productDescription,
          image: updatingImages,
          featured,
          homepProduct: homeProducts,
          availability,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      toast.success(result.data.message || "Equipment updated successfully!");
      navigate("/admin/items");
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.error || "Error updating product.");
    } finally {
      setIsSubmitting(false);
    }
  }

  if (!itemData.key) {
    return (
      <div className="max-w-md mx-auto my-12 bg-slate-900 border border-slate-800 rounded-3xl p-8 text-center space-y-4">
        <h3 className="text-lg font-bold text-white">No Item Selected</h3>
        <p className="text-xs text-slate-400">Please choose an item from the catalog to edit.</p>
        <Link
          to="/admin/items"
          className="inline-block px-5 py-2.5 rounded-xl bg-orange-500 text-white font-semibold text-xs"
        >
          Back to Equipment List
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-800">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-orange-400">
            Catalog Management
          </span>
          <h1 className="text-2xl font-extrabold text-white tracking-tight mt-1">
            Edit Equipment Specifications
          </h1>
        </div>

        <Link
          to="/admin/items"
          className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition"
        >
          <FaArrowLeft size={11} />
          <span>Back to Catalog</span>
        </Link>
      </div>

      {/* Form Card */}
      <form
        onSubmit={handleUpdateItem}
        className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-5 text-xs"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-slate-300 font-semibold mb-1">
              SKU Key (Immutable)
            </label>
            <input
              type="text"
              disabled
              value={productKey}
              className="w-full p-2.5 bg-slate-950/60 border border-slate-800 rounded-xl text-slate-400 font-mono cursor-not-allowed"
            />
          </div>

          <div>
            <label className="block text-slate-300 font-semibold mb-1">
              Equipment Name / Title
            </label>
            <input
              type="text"
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
              className="w-full p-2.5 bg-slate-950 border border-slate-700/80 rounded-xl text-white focus:outline-none focus:border-orange-500"
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-slate-300 font-semibold mb-1">
              Daily Rate (LKR)
            </label>
            <input
              type="number"
              min="0"
              value={productPrice}
              onChange={(e) => setProductPrice(e.target.value)}
              className="w-full p-2.5 bg-slate-950 border border-slate-700/80 rounded-xl text-white focus:outline-none focus:border-orange-500"
              required
            />
          </div>

          <div>
            <label className="block text-slate-300 font-semibold mb-1">
              Category
            </label>
            <select
              value={productCategory}
              onChange={(e) => setProductCategory(e.target.value)}
              className="w-full p-2.5 bg-slate-950 border border-slate-700/80 rounded-xl text-white focus:outline-none focus:border-orange-500"
            >
              <option value="audio">Audio Equipment</option>
              <option value="light">Stage Lighting</option>
            </select>
          </div>

          <div>
            <label className="block text-slate-300 font-semibold mb-1">
              Inventory Units
            </label>
            <input
              type="number"
              min="0"
              step="1"
              value={inventoryQuantity}
              onChange={(e) => setInventoryQuantity(e.target.value)}
              className="w-full p-2.5 bg-slate-950 border border-slate-700/80 rounded-xl text-white focus:outline-none focus:border-orange-500"
              required
            />
          </div>

          <div>
            <label className="block text-slate-300 font-semibold mb-1">
              Dimensions
            </label>
            <input
              type="text"
              value={productDimension}
              onChange={(e) => setProductDimension(e.target.value)}
              className="w-full p-2.5 bg-slate-950 border border-slate-700/80 rounded-xl text-white focus:outline-none focus:border-orange-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-slate-300 font-semibold mb-1">
            Technical Description
          </label>
          <textarea
            rows={4}
            value={productDescription}
            onChange={(e) => setProductDescription(e.target.value)}
            className="w-full p-3 bg-slate-950 border border-slate-700/80 rounded-xl text-white focus:outline-none focus:border-orange-500 resize-none leading-relaxed"
          />
        </div>

        {/* Existing Image Preview */}
        {itemData.image && itemData.image.length > 0 && (
          <div>
            <label className="block text-slate-300 font-semibold mb-1">Current Media</label>
            <div className="flex gap-2 overflow-x-auto pb-1">
              {(Array.isArray(itemData.image) ? itemData.image : [itemData.image]).map(
                (img, idx) => (
                  <img
                    key={idx}
                    src={img}
                    alt="current"
                    className="w-16 h-16 object-contain rounded-xl bg-slate-950 p-1 border border-slate-800"
                  />
                )
              )}
            </div>
          </div>
        )}

        {/* Upload replacement images */}
        <div>
          <label className="block text-slate-300 font-semibold mb-1">
            Replace Photos (Optional, max 5)
          </label>
          <div className="p-4 bg-slate-950 rounded-2xl border border-dashed border-slate-700 text-center space-y-2">
            <FaImage className="text-xl text-slate-500 mx-auto" />
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={(e) => setProductImages([...e.target.files])}
              className="text-slate-400 file:mr-2 file:py-1 file:px-3 file:rounded-xl file:border-0 file:text-xs file:bg-slate-800 file:text-white"
            />
            {productImages.length > 0 && (
              <p className="text-orange-400 font-semibold">
                {productImages.length} replacement image(s) queued
              </p>
            )}
          </div>
        </div>

        {/* Flags */}
        <div className="flex flex-wrap items-center gap-6 pt-2">
          <label className="flex items-center gap-2 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={availability}
              onChange={(e) => setAvailability(e.target.checked)}
              className="rounded bg-slate-950 border-slate-700 text-emerald-500 focus:ring-0 w-4 h-4"
            />
            <span className="text-slate-300 font-medium">Available for booking</span>
          </label>

          <label className="flex items-center gap-2 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={featured}
              onChange={(e) => setFeatured(e.target.checked)}
              className="rounded bg-slate-950 border-slate-700 text-orange-500 focus:ring-0 w-4 h-4"
            />
            <span className="text-slate-300 font-medium">Mark as Featured</span>
          </label>

          <label className="flex items-center gap-2 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={homeProducts}
              onChange={(e) => setHomeProducts(e.target.checked)}
              className="rounded bg-slate-950 border-slate-700 text-orange-500 focus:ring-0 w-4 h-4"
            />
            <span className="text-slate-300 font-medium">Show in Homepage Showcase</span>
          </label>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
          <button
            type="button"
            onClick={() => navigate("/admin/items")}
            className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold transition"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="px-6 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold shadow-lg shadow-orange-500/30 transition disabled:opacity-50"
          >
            {isSubmitting ? "Updating..." : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  );
}
