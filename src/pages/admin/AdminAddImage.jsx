import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { FaImage, FaArrowLeft, FaPlus, FaTrash } from "react-icons/fa";
import axios from "axios";
import toast from "react-hot-toast";
import mediaUpload from "../../Utils/MediaUpload";

export default function AdminAddImage() {
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [functionName, setFunctionName] = useState("");
  const [description, setDescription] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [existingImages, setExistingImages] = useState([]);
  const [loadingList, setLoadingList] = useState(true);

  const navigate = useNavigate();
  const backendurl = import.meta.env.VITE_BACKEND_URL;

  const fetchExisting = () => {
    const token = localStorage.getItem("token");
    setLoadingList(true);
    axios
      .get(`${backendurl}/api/addImage`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      })
      .then((res) => {
        setExistingImages(Array.isArray(res.data) ? res.data : []);
      })
      .catch((err) => {
        console.warn("Failed to load existing gallery images:", err);
      })
      .finally(() => {
        setLoadingList(false);
      });
  };

  useEffect(() => {
    fetchExisting();
  }, []);

  const handleImageSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!imageFile || !functionName || !description) {
      toast.error("All fields (image, title, description) are required.");
      return;
    }

    const token = localStorage.getItem("token");
    if (!token) {
      toast.error("Unauthorized. Please log in.");
      return;
    }

    setIsSubmitting(true);
    try {
      const imageUrl = await mediaUpload(imageFile);

      await axios.post(
        `${backendurl}/api/addImage`,
        {
          image: imageUrl,
          functionName: functionName,
          discription: description,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      toast.success("Gallery image published successfully!");
      setImageFile(null);
      setImagePreview(null);
      setFunctionName("");
      setDescription("");
      fetchExisting();
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.error || "Error adding gallery image.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-800">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-orange-400">
            Showcase Media
          </span>
          <h1 className="text-2xl font-extrabold text-white tracking-tight mt-1">
            Gallery Management
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Upload and manage live event sound & lighting production photos
          </p>
        </div>

        <Link
          to="/gallery"
          target="_blank"
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-xs text-orange-400 border border-slate-800 transition"
        >
          <span>View Public Gallery ↗</span>
        </Link>
      </div>

      {/* Upload Card */}
      <form
        onSubmit={handleSubmit}
        className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-5 text-xs shadow-xl"
      >
        <h2 className="text-sm font-bold text-white uppercase tracking-wider">
          Upload New Event Photo
        </h2>

        {/* Media Chooser */}
        <div>
          <label className="block text-slate-300 font-semibold mb-1.5">
            Stage / Concert Photo
          </label>
          <div className="p-6 bg-slate-950 rounded-2xl border border-dashed border-slate-700 text-center space-y-3">
            {imagePreview ? (
              <div className="relative max-w-xs mx-auto">
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="rounded-xl max-h-48 mx-auto object-cover border border-slate-700"
                />
                <button
                  type="button"
                  onClick={() => {
                    setImageFile(null);
                    setImagePreview(null);
                  }}
                  className="mt-2 text-rose-400 text-xs hover:underline"
                >
                  Change Image
                </button>
              </div>
            ) : (
              <>
                <FaImage className="text-3xl text-slate-500 mx-auto" />
                <p className="text-slate-400">Choose a high-resolution concert or stage setup photo</p>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageSelect}
                  className="text-slate-400 file:mr-2 file:py-1 file:px-3 file:rounded-xl file:border-0 file:text-xs file:bg-slate-800 file:text-white cursor-pointer"
                  required
                />
              </>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-slate-300 font-semibold mb-1">
              Event or Function Name
            </label>
            <input
              type="text"
              placeholder="e.g. Summer Rock Fest 2026 / Colombo Gala"
              value={functionName}
              onChange={(e) => setFunctionName(e.target.value)}
              className="w-full p-2.5 bg-slate-950 border border-slate-700/80 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-orange-500"
              required
            />
          </div>

          <div>
            <label className="block text-slate-300 font-semibold mb-1">
              Production Details & Gear Deployed
            </label>
            <textarea
              placeholder="e.g. 12x Line Arrays + 6x Dual 18 Subs + 16 Moving Heads..."
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full p-2.5 bg-slate-950 border border-slate-700/80 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-orange-500 resize-none"
              required
            />
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-500 hover:to-amber-400 text-white font-bold shadow-lg shadow-orange-600/30 transition disabled:opacity-50 flex items-center gap-2"
          >
            {isSubmitting ? (
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <FaPlus size={11} />
                <span>Upload to Public Gallery</span>
              </>
            )}
          </button>
        </div>
      </form>

      {/* Existing Gallery Photos */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4 shadow-xl">
        <h2 className="text-sm font-bold text-white uppercase tracking-wider">
          Currently Published Gallery ({existingImages.length})
        </h2>

        {loadingList ? (
          <div className="h-32 bg-slate-950/40 rounded-2xl animate-pulse" />
        ) : existingImages.length === 0 ? (
          <p className="text-xs text-slate-500">No gallery photos currently uploaded.</p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {existingImages.map((img) => (
              <div
                key={img._id || img.id}
                className="bg-slate-950 rounded-2xl overflow-hidden border border-slate-800 space-y-1.5 p-2"
              >
                <div className="aspect-video w-full rounded-xl overflow-hidden bg-black">
                  <img
                    src={img.image}
                    alt={img.functionName}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.src = "/home.jpg";
                    }}
                  />
                </div>
                <div className="px-1">
                  <h4 className="text-xs font-bold text-white truncate">
                    {img.functionName || "Event"}
                  </h4>
                  <p className="text-[10px] text-slate-400 truncate">
                    {img.discription || "-"}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
