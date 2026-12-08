import type { Metadata } from "next";
import Breadcrumbs from "../../components/layout/Breadcrumbs";
import CustomArtworkForm from "../../components/custom-artwork/CustomArtworkForm";

export const metadata: Metadata = {
  title: "Request Custom Artwork | TimberCraft",
  description: "Share your idea, reference images and budget — our master carvers will reply with a concept and quote within 48 hours.",
};

export default function CustomArtworkRequestPage() {
  return (
    <div className="w-full bg-[#fcfbf9] pb-20 pt-8 sm:pt-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Custom Artwork", href: "/custom-artwork" }, { label: "Request a Commission" }]} className="mb-8" />

        <div className="mb-8 pb-6 border-b border-neutral-200/80">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-900">Bespoke Commission</span>
          <h1 className="mt-1 text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-neutral-900">
            Request a Custom Piece
          </h1>
          <p className="mt-2 text-sm text-neutral-600 max-w-2xl">
            Four short steps. Our design team will reply within 48 hours with a concept sketch, timber recommendation and a transparent quote — no obligation.
          </p>
        </div>

        <CustomArtworkForm />
      </div>
    </div>
  );
}
