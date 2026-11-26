import Image from "next/image";
import mobileImage from "../../../public/images/mobile.jpg";
import pcImage from "../../../public/images/pc.jpg";
import foodImage from "../../../public/images/food.jpg";
import bagImage from "../../../public/images/bag.jpg";

const imageSizes = `
  (max-width: 767px) calc((100vw - 90px) / 3),
  (max-width: 1099px) calc((40vw - 80.4px) / 3),
  120px
`;

export default function Test() {
  return (
    <main className="mx-auto w-full max-w-275 px-4 py-10">
      <h1 className="mb-10 text-4xl font-bold text-blue-700 text-center">
        Add New Product
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-[3fr_2fr] gap-6">
        {/* SECTION1: Product Identity Section */}

        <section className="border rounded-lg border-slate-400 px-4 py-8">
          <h2 className="mb-5 font-bold text-2xl">Product Identity</h2>
          <div className="grid gap-4">
            {/* Product Name */}
            <div className="space-y-2">
              <label
                htmlFor="product-name"
                className="block text-sm text-slate-700"
              >
                Product Name
              </label>
              <input
                type="text"
                id="product-name"
                name="name"
                placeholder="Enter Product Name"
                className="
                border border-slate-300 rounded-lg
                w-full
                px-3 py-1.5
                bg-white
                text-sm
                placeholder:text-slate-400
                focus:border-blue-500
                focus:outline-none
                focus:ring-2 focus:ring-blue-500/20
                "
              />
            </div>

            {/* Description */}
            <div className="space-y-2">
              <label
                htmlFor="product-description"
                className="block text-sm text-slate-700"
              >
                Description
              </label>
              <textarea
                name="description"
                id="product-description"
                placeholder="Product Description"
                rows={4}
                className="
              border border-slate-300 rounded-lg
              w-full
              bg-white
              px-3 py-1.5
              text-sm
              placeholder:text-slate-400
              focus:border-blue-500
              focus:outline-none
              focus:ring-2 focus:ring-blue-500/20"
              ></textarea>
            </div>

            {/* Product Category */}

            <div className="space-y-2">
              <label
                htmlFor="category"
                className="block text-sm text-slate-700"
              >
                Category:
              </label>
              <select
                name="category"
                id="category"
                defaultValue=""
                className="
              border border-slate-300 rounded-lg
              w-full
              bg-white
              px-3 py-1.5
              text-sm
              focus:border-blue-500
              focus:outline-none
              focus:ring-2 focus:ring-blue-500/20"
              >
                <option value="" disabled>
                  Select Category
                </option>
                <option value="food">Food</option>
                <option value="clothes">Clothes</option>
                <option value="electronics">Electronics</option>
                <option value="health">Health</option>
              </select>
            </div>

            {/* Product Price / Stock  */}

            <div className="grid grid-cols-2 gap-4">
              {/* price */}
              <div className="space-y-2">
                <label htmlFor="price" className="block text-sm text-slate-700">
                  Price
                </label>
                <input
                  type="number"
                  id="price"
                  name="price"
                  placeholder="00.0"
                  min={0}
                  step={0.01}
                  className="
                w-full
                border border-slate-300 rounded-lg
                px-3 py-1.5
                bg-white
                text-sm
                focus:border-blue-500
                focus:outline-none
                focus:ring-2 focus:ring-blue-500/20"
                />
              </div>
              {/* Stock */}
              <div className="space-y-2">
                <label htmlFor="stock" className="block text-sm text-slate-700">
                  Stock
                </label>
                <input
                  type="number"
                  id="stock"
                  name="stock"
                  placeholder="0"
                  min={0}
                  step={1}
                  className="
                w-full
                border border-slate-300 rounded-lg
                px-3 py-1.5
                bg-white
                text-sm
                focus:border-blue-500
                focus:outline-none
                focus:ring-2 focus:ring-blue-500/20"
                />
              </div>
            </div>
          </div>
        </section>

        {/* SECTION1: Image Section */}

        <section
          className="border rounded-lg border-slate-400 px-4 py-8
        grid gap-4"
        >
          <h2 className="font-bold text-2xl">Product Images</h2>
          {/* Uploaded Area */}
          <div
            className="
          border-2 border-dashed border-slate-300 rounded-lg
          flex flex-col gap-2
          px-4 py-8
          items-center
          justify-center
          w-full
          bg-slate-50"
          >
            <div>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="40"
                height="40"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-image-up preview-icon"
              >
                <path d="M10.3 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10l-3.1-3.1a2 2 0 0 0-2.814.014L6 21" />
                <path d="m14 19.5 3-3 3 3" />
                <path d="M17 22v-5.5" />
                <circle cx="9" cy="9" r="2" />
              </svg>
            </div>
            <h3 className="font-bold text-lg">Upload product images</h3>
            <p>Drag and drop images here, or browse files</p>
            <button
              type="button"
              className="bg-blue-100 px-2 py-2 rounded-lg text-blue-700"
            >
              Choose Images
            </button>
            <p>PNG, JPG or WEBP</p>
          </div>

          {/* SECTION2: Image Previews */}
          <div>
            <h3 className="font-bold text-lg mb-5">Selected images</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              <div className="relative aspect-square rounded-lg overflow-hidden">
                <Image
                  src={mobileImage}
                  alt="mobile"
                  sizes={imageSizes}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="relative aspect-square rounded-lg overflow-hidden">
                <Image
                  src={pcImage}
                  alt="pc"
                  sizes={imageSizes}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="relative aspect-square rounded-lg overflow-hidden">
                <Image
                  src={foodImage}
                  alt="corn"
                  sizes={imageSizes}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="relative aspect-square rounded-lg overflow-hidden">
                <Image
                  src={bagImage}
                  alt="bag"
                  sizes={imageSizes}
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
