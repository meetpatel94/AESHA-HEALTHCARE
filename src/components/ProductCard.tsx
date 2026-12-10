import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Product } from '../data/products';
import { useEnquiryModal } from '../context/EnquiryModalContext';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { openEnquiryModal } = useEnquiryModal();

  return (
    <article className="group h-full flex flex-col bg-white border border-slate-200/90 rounded-lg overflow-hidden transition-all duration-300 hover:border-[#087FC4]/45 hover:shadow-[0_16px_40px_rgba(11,35,69,0.08)]">
      {/* Image Frame */}
      <Link
        to={`/products/${product.slug}`}
        className="relative block aspect-[16/10] bg-[#F4F7FA] overflow-hidden border-b border-slate-100"
      >
        <img
          src={product.image}
          alt={product.imageAlt}
          loading="lazy"
          className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
        <span className="absolute top-3.5 left-3.5 inline-flex items-center px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.1em] bg-white/95 text-[#0B2345] border border-slate-200/80 rounded-sm shadow-xs">
          {product.categoryLabel}
        </span>
      </Link>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#087FC4]">
          {product.brand} Imaging Portfolio
        </p>
        <h3 className="mt-1.5 text-xl font-bold text-[#0B2345] group-hover:text-[#087FC4] transition-colors">
          <Link to={`/products/${product.slug}`}>{product.name}</Link>
        </h3>
        <p className="mt-2.5 text-[14px] leading-relaxed text-[#64748B] flex-1">
          {product.shortDescription}
        </p>

        {/* Actions */}
        <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap items-center gap-3">
          <Link
            to={`/products/${product.slug}`}
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-[13px] font-semibold text-[#0B2345] bg-[#EAF5FC] hover:bg-[#0B2345] hover:text-white rounded-md transition-colors duration-200"
          >
            <span>View Details</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <button
            type="button"
            onClick={() =>
              openEnquiryModal({
                title: `Enquire About ${product.name}`,
                subtitle:
                  'Request verified manufacturer documentation, availability, or maintenance options from Aesha Health Care.',
                enquiryType: 'Product Sales',
                productOrModel: `${product.name} (${
                  product.category === 'cr-systems'
                    ? 'CR System'
                    : 'Dry Laser Imager'
                })`,
              })
            }
            className="flex-1 inline-flex items-center justify-center px-4 py-2.5 text-[13px] font-semibold text-white bg-[#087FC4] hover:bg-[#06659D] rounded-md transition-colors duration-200 cursor-pointer"
          >
            Enquire Now
          </button>
        </div>
      </div>
    </article>
  );
};
