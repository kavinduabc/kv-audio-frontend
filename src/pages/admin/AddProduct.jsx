import React, { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate, Link } from "react-router-dom";
import mediaUpload from "../../Utils/MediaUpload";
import { FaImage, FaArrowLeft, FaPlus, FaLightbulb, FaTimes } from "react-icons/fa";

/* ─── Realistic KV Audio example products ─────────────────────────────────── */
const EXAMPLES = [
  {
    label: "Line Array Speaker",
    icon: "🔊",
    data: {
      key: "KV-LA-212",
      name: "Dual 12-inch Professional Line Array Cabinet",
      price: "14500",
      category: "audio",
      dimension: "340 x 460 x 1120 mm / 32 kg",
      description:
        "High-output dual 12-inch line array cabinet featuring neodymium LF drivers and a 1.4-inch HF compression driver. Frequency response 55 Hz–20 kHz (±3 dB), continuous SPL 138 dB peak. Trapezoidal birch-ply enclosure with M20 pole cup, four-point rigging hardware, and NL4 Speakon connectors. Ships with padded road-case and rigging pins. Recommended for indoor venues up to 500 persons or outdoor concerts in cardioid sub configuration.",
      featured: true,
      homeProducts: true,
    },
  },
  {
    label: "18-inch Subwoofer",
    icon: "🎛️",
    data: {
      key: "KV-SUB-18B",
      name: "Dual 18-inch High-Power Bass Reflex Subwoofer",
      price: "18000",
      category: "audio",
      dimension: "600 x 800 x 750 mm / 68 kg",
      description:
        "Dual 18-inch vented subwoofer delivering 4000 W peak power output and 140 dB max SPL. Bass-reflex cabinet with recessed ergonomic handles and dual NL8 Speakon connectors. Frequency response 28 Hz–150 Hz. Stackable with dedicated caster board included. Ideal for high-impact festivals, stadium events, and permanent install applications.",
      featured: false,
      homeProducts: false,
    },
  },
  {
    label: "Moving Head Beam",
    icon: "💡",
    data: {
      key: "KV-MHB-280",
      name: "280W Professional Moving Head Beam Light",
      price: "9500",
      category: "light",
      dimension: "380 x 220 x 500 mm / 14.5 kg",
      description:
        "280 W Sharpy-class moving head beam with 7R discharge lamp, 2.5°–5° beam angle, and 540°/270° pan-tilt range. Features 14 dichroic colours + white, 17-slot gobo wheel, 3-facet prism, and variable frost. Smooth 16-bit DMX movement with auto position correction. IP20 rated. Suitable for concerts, clubs, theatrical productions, and corporate events. DMX-512, Art-Net compatible.",
      featured: true,
      homeProducts: false,
    },
  },
  {
    label: "Digital Mixer",
    icon: "🎚️",
    data: {
      key: "KV-MX-32",
      name: "32-Channel Digital Stage Mixer with Dante",
      price: "22000",
      category: "audio",
      dimension: "585 x 445 x 195 mm / 15.3 kg",
      description:
        "32-input digital mixing console with 32-bit/96 kHz converters, built-in 32×32 Dante networking, and 25 mix buses. Includes 32 recallable MIDAS preamps, integrated 31-band GEQ, 4 FX slots (Lexicon reverbs included), and remote iPad control via Wi-Fi dongle. Durable all-metal chassis with motorised faders. Perfect for live sound, broadcast, and corporate AV production.",
      featured: false,
      homeProducts: true,
    },
  },
  {
    label: "5-Piece Drum Kit",
    icon: "🥁",
    data: {
      key: "KV-DR-5PC",
      name: "5-Piece Acoustic Drum Kit with Hardware",
      price: "12500",
      category: "audio",
      dimension: "Full-size kit / 5 drums, cymbals, and stands",
      description:
        "Complete five-piece acoustic drum kit for live bands, rehearsals, and stage events. Includes kick, snare, toms, cymbals, stands, and a drum throne.",
      featured: true,
      homeProducts: true,
    },
  },
  {
    label: "Electric Guitar",
    icon: "🎸",
    data: {
      key: "KV-GTR-ELEC",
      name: "Solid-Body Electric Guitar",
      price: "5500",
      category: "audio",
      dimension: "Full size / 6-string",
      description:
        "Versatile six-string electric guitar supplied with a cable and strap, suitable for performances, rehearsals, and recording sessions.",
      featured: false,
      homeProducts: false,
    },
  },
  {
    label: "Acoustic Guitar",
    icon: "🎸",
    data: {
      key: "KV-GTR-ACOU",
      name: "Steel-String Acoustic Guitar",
      price: "4000",
      category: "audio",
      dimension: "Full size / 6-string",
      description:
        "Full-size steel-string acoustic guitar for unplugged performances, ceremonies, and small events. Includes a gig bag and spare picks.",
      featured: false,
      homeProducts: false,
    },
  },
  {
    label: "Wireless Microphone Set",
    icon: "🎤",
    data: {
      key: "KV-MIC-WLS2",
      name: "Dual-Channel Wireless Handheld Microphone Set",
      price: "5000",
      category: "audio",
      dimension: "Receiver and 2 handheld microphones",
      description:
        "Two-channel wireless microphone system with two handheld microphones and a receiver for speeches, karaoke, and live performances.",
      featured: true,
      homeProducts: false,
    },
  },
  {
    label: "Powered Stage Monitor",
    icon: "🔊",
    data: {
      key: "KV-MON-12P",
      name: "12-inch Powered Stage Monitor",
      price: "7500",
      category: "audio",
      dimension: "350 x 440 x 300 mm / 16 kg",
      description:
        "Powered 12-inch floor monitor with onboard level and tone controls for clear performer monitoring on stage.",
      featured: false,
      homeProducts: false,
    },
  },
];

export default function AddProduct() {
  const [productKey, setProductKey] = useState("");
  const [productName, setProductName] = useState("");
  const [productPrice, setProductPrice] = useState("");
  const [inventoryQuantity, setInventoryQuantity] = useState("");
  const [productCategory, setProductCategory] = useState("audio");
  const [productDimension, setProductDimension] = useState("");
  const [productDescription, setProductDescription] = useState("");
  const [productImages, setProductImages] = useState([]);
  const [featured, setFeatured] = useState(false);
  const [homeProducts, setHomeProducts] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showExamples, setShowExamples] = useState(false);
  const [exampleLoaded, setExampleLoaded] = useState(null); // label of loaded example

  const navigate = useNavigate();

  /* Load a preset example into all state fields */
  function loadExample(example) {
    const d = example.data;
    setProductKey(d.key);
    setProductName(d.name);
    setProductPrice(d.price);
    setProductCategory(d.category);
    setProductDimension(d.dimension);
    setProductDescription(d.description);
    setFeatured(d.featured);
    setHomeProducts(d.homeProducts);
    setExampleLoaded(example.label);
    setShowExamples(false);
    toast.success(`"${example.label}" example loaded — edit the fields to match your product.`, {
      duration: 4000,
    });
  }

  /* Clear example banner without clearing form */
  function dismissBanner() {
    setExampleLoaded(null);
  }

  async function handleAddItem(e) {
    e.preventDefault();

    if (!productKey || !productName || !productPrice) {
      toast.error("Please fill in key, name, and price.");
      return;
    }

    if (productImages.length > 5) {
      toast.error("You can upload a maximum of 5 images.");
      return;
    }

    const token = localStorage.getItem("token");
    const backendurl = import.meta.env.VITE_BACKEND_URL;
    if (!token) {
      toast.error("Unauthorized. Please log in.");
      return;
    }

    setIsSubmitting(true);
    try {
      let imageUrls = [];
      if (productImages.length > 0) {
        imageUrls = await Promise.all(
          productImages.map((img) => mediaUpload(img))
        );
      }

      const result = await axios.post(
        `${backendurl}/api/product`,
        {
          key: productKey,
          name: productName,
          price: Number(productPrice),
          category: productCategory,
          inventoryQuantity: Number(inventoryQuantity),
          dimensions: productDimension,
          description: productDescription,
          image: imageUrls,
          featured,
          homepProduct: homeProducts,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      toast.success(result.data.message || "Product added successfully!");
      navigate("/admin/items");
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.error || "Error adding product.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-800">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-orange-400">
            Inventory Editor
          </span>
          <h1 className="text-2xl font-extrabold text-white tracking-tight mt-1">
            Add New Equipment Model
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

      {/* ── Example Loader Bar ──────────────────────────────────────────────── */}
      <div className="bg-slate-900/60 border border-slate-700/60 rounded-2xl p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FaLightbulb className="text-amber-400" size={14} />
            <span className="text-sm font-semibold text-slate-200">
              Need a starting point?
            </span>
            <span className="text-xs text-slate-400">
              Load an example to pre-fill all fields with realistic KV Audio specifications.
            </span>
          </div>
          <button
            type="button"
            onClick={() => setShowExamples((v) => !v)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-amber-400 text-xs font-semibold transition"
          >
            <FaLightbulb size={11} />
            {showExamples ? "Hide Examples" : "Browse Examples"}
          </button>
        </div>

        {/* Example cards */}
        {showExamples && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
            {EXAMPLES.map((ex) => (
              <button
                key={ex.label}
                type="button"
                onClick={() => loadExample(ex)}
                className="flex flex-col items-center gap-1.5 p-3 rounded-xl bg-slate-950 border border-slate-700 hover:border-orange-500/60 hover:bg-orange-500/5 transition text-center group"
              >
                <span className="text-2xl">{ex.icon}</span>
                <span className="text-xs font-semibold text-slate-300 group-hover:text-orange-400 leading-tight">
                  {ex.label}
                </span>
                <span className="text-[10px] text-slate-500 uppercase tracking-wider">
                  {ex.data.category === "audio" ? "Audio" : "Lighting"}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* ── Example Loaded Notice ──────────────────────────────────────────── */}
      {exampleLoaded && (
        <div className="flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl bg-orange-500/10 border border-orange-500/30 text-xs">
          <p className="text-orange-300 font-medium">
            ✏️ <strong>"{exampleLoaded}"</strong> example loaded — these are sample values.
            Update all fields to match your actual product before publishing.
          </p>
          <button
            type="button"
            onClick={dismissBanner}
            className="text-slate-500 hover:text-white shrink-0 transition"
          >
            <FaTimes size={12} />
          </button>
        </div>
      )}

      {/* Form Card */}
      <form
        onSubmit={handleAddItem}
        className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-5 text-xs"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-slate-300 font-semibold mb-1">
              Product Key / SKU Code
            </label>
            <input
              type="text"
              placeholder="e.g. KV-LA-15, KV-SUB-18B, KV-MHB-280"
              value={productKey}
              onChange={(e) => setProductKey(e.target.value)}
              className="w-full p-2.5 bg-slate-950 border border-slate-700/80 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-orange-500"
              required
            />
          </div>

          <div>
            <label className="block text-slate-300 font-semibold mb-1">
              Equipment Name / Model
            </label>
            <input
              type="text"
              placeholder="e.g. Dual 18-inch High-Power Subwoofer Cabinet"
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
              className="w-full p-2.5 bg-slate-950 border border-slate-700/80 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-orange-500"
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-slate-300 font-semibold mb-1">
              Daily Rental Rate (LKR)
            </label>
            <input
              type="number"
              min="0"
              placeholder="e.g. 14500"
              value={productPrice}
              onChange={(e) => setProductPrice(e.target.value)}
              className="w-full p-2.5 bg-slate-950 border border-slate-700/80 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-orange-500"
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
              placeholder="Physical units owned"
              value={inventoryQuantity}
              onChange={(e) => setInventoryQuantity(e.target.value)}
              className="w-full p-2.5 bg-slate-950 border border-slate-700/80 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-orange-500"
              required
            />
          </div>

          <div>
            <label className="block text-slate-300 font-semibold mb-1">
              Dimensions / Enclosure Specs
            </label>
            <input
              type="text"
              placeholder="e.g. 340 x 460 x 1120 mm / 32 kg"
              value={productDimension}
              onChange={(e) => setProductDimension(e.target.value)}
              className="w-full p-2.5 bg-slate-950 border border-slate-700/80 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-orange-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-slate-300 font-semibold mb-1">
            Technical Description &amp; Acoustic Specifications
          </label>
          <textarea
            placeholder="e.g. High-output dual 12-inch line array cabinet featuring neodymium LF drivers, 1.4-inch HF compression driver. Frequency response 55 Hz–20 kHz (±3 dB), peak SPL 138 dB. Includes M20 pole cup, four-point rigging hardware, NL4 Speakon connectors, and padded road-case. Recommended for indoor venues up to 500 persons..."
            rows={5}
            value={productDescription}
            onChange={(e) => setProductDescription(e.target.value)}
            className="w-full p-3 bg-slate-950 border border-slate-700/80 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-orange-500 resize-none leading-relaxed"
          />
        </div>

        {/* Image Upload Area */}
        <div>
          <label className="block text-slate-300 font-semibold mb-1">
            Product Photos (Max 5 images)
          </label>
          <div className="p-4 bg-slate-950 rounded-2xl border border-dashed border-slate-700 text-center space-y-2">
            <FaImage className="text-2xl text-slate-500 mx-auto" />
            <p className="text-slate-400">
              Select up to 5 clear equipment photos (PNG, JPG, WEBP)
            </p>
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={(e) => setProductImages([...e.target.files])}
              className="text-slate-400 file:mr-2 file:py-1 file:px-3 file:rounded-xl file:border-0 file:text-xs file:bg-slate-800 file:text-white cursor-pointer"
            />
            {productImages.length > 0 && (
              <p className="text-orange-400 font-semibold">
                {productImages.length} image(s) queued for upload
              </p>
            )}
          </div>
        </div>

        {/* Flags */}
        <div className="flex flex-wrap items-center gap-6 pt-2">
          <label className="flex items-center gap-2 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={featured}
              onChange={(e) => setFeatured(e.target.checked)}
              className="rounded bg-slate-950 border-slate-700 text-orange-500 focus:ring-0 w-4 h-4"
            />
            <span className="text-slate-300 font-medium">Highlight as Featured Product</span>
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

        {/* Buttons */}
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
            className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-500 hover:to-amber-400 text-white font-bold shadow-lg shadow-orange-600/30 transition disabled:opacity-50 flex items-center gap-2"
          >
            {isSubmitting ? (
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <FaPlus size={11} />
                <span>Save &amp; Publish Equipment</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
