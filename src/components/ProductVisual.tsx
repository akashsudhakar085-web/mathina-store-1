import { useState } from 'react';
import { Package } from 'lucide-react';
import type { Product, ProductPackVisual } from '../data/catalog';

interface ProductVisualProps {
  product: Product;
  className?: string;
}

function PackIllustration({ visual }: { visual: ProductPackVisual }) {
  const { silhouette, backdrop, packColor, labelColor, accentColor, inkColor, labelTitle, labelSub } = visual;

  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden"
      style={{ backgroundColor: backdrop }}
    >
      {/* Subtle studio floor band */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[26%]"
        style={{ backgroundColor: 'rgba(16, 59, 43, 0.045)' }}
      />
      <svg
        viewBox="0 0 240 180"
        className="relative h-[86%] w-[86%] transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        role="img"
        aria-label={`${labelTitle} ${labelSub} package`}
      >
        {/* Grounded soft ellipse shadow */}
        <ellipse cx="120" cy="156" rx={silhouette === 'bar' ? 68 : 48} ry="7" fill="rgba(16, 59, 43, 0.11)" />

        {silhouette === 'sack' && (
          <g>
            <path d="M74 36H166L173 148C173 152 169 155 165 155H75C71 155 67 152 67 148L74 36Z" fill={packColor} />
            <path d="M74 36L82 26H158L166 36H74Z" fill={accentColor} />
            <path d="M166 36L173 148C173 152 169 155 165 155H146L146 36H166Z" fill="rgba(0,0,0,0.08)" />
            <rect x="81" y="54" width="78" height="72" rx="4" fill={labelColor} />
            <rect x="81" y="114" width="78" height="12" rx="0" fill={accentColor} />
            <text x="120" y="83" textAnchor="middle" fill={inkColor} fontSize="11.5" fontWeight="700" fontFamily="DM Sans, sans-serif" letterSpacing="0.06em">
              {labelTitle}
            </text>
            <text x="120" y="100" textAnchor="middle" fill={inkColor} fontSize="9.5" fontWeight="500" fontFamily="DM Sans, sans-serif" opacity="0.72">
              {labelSub}
            </text>
            <text x="120" y="123" textAnchor="middle" fill="#FFFFFF" fontSize="6.5" fontWeight="600" fontFamily="DM Sans, sans-serif" letterSpacing="0.1em">
              MATHINA SELECT
            </text>
          </g>
        )}

        {silhouette === 'pouch' && (
          <g>
            <rect x="74" y="28" width="92" height="126" rx="10" fill={packColor} />
            <rect x="74" y="28" width="92" height="16" rx="4" fill={accentColor} />
            <path d="M148 28H156C161.5 28 166 32.5 166 38V144C166 149.5 161.5 154 156 154H148V28Z" fill="rgba(0,0,0,0.07)" />
            <rect x="85" y="59" width="70" height="70" rx="6" fill={labelColor} />
            <circle cx="120" cy="75" r="4" fill={accentColor} />
            <text x="120" y="96" textAnchor="middle" fill={inkColor} fontSize="10.5" fontWeight="700" fontFamily="DM Sans, sans-serif" letterSpacing="0.05em">
              {labelTitle}
            </text>
            <text x="120" y="112" textAnchor="middle" fill={inkColor} fontSize="9" fontWeight="500" fontFamily="DM Sans, sans-serif" opacity="0.72">
              {labelSub}
            </text>
          </g>
        )}

        {silhouette === 'box' && (
          <g>
            <rect x="72" y="34" width="84" height="120" rx="4" fill={packColor} />
            <path d="M156 34L172 42V148L156 154V34Z" fill="rgba(0,0,0,0.16)" />
            <path d="M156 34L172 42V148L156 154V34Z" fill={packColor} opacity="0.78" />
            <path d="M72 34L88 26H172L156 34H72Z" fill={accentColor} />
            <rect x="80" y="54" width="68" height="78" rx="3" fill={labelColor} />
            <rect x="80" y="54" width="68" height="6" fill={accentColor} />
            <text x="114" y="88" textAnchor="middle" fill={inkColor} fontSize="12" fontWeight="700" fontFamily="DM Sans, sans-serif" letterSpacing="0.06em">
              {labelTitle}
            </text>
            <text x="114" y="106" textAnchor="middle" fill={inkColor} fontSize="9" fontWeight="500" fontFamily="DM Sans, sans-serif" opacity="0.74">
              {labelSub}
            </text>
          </g>
        )}

        {silhouette === 'bottle' && (
          <g>
            <rect x="105" y="19" width="30" height="13" rx="3" fill={accentColor} />
            <rect x="108" y="32" width="24" height="16" fill={packColor} opacity="0.88" />
            <path d="M90 64C90 54 100 48 108 48H132C140 48 150 54 150 64V146C150 151 146 155 141 155H99C94 155 90 151 90 146V64Z" fill={packColor} />
            <path d="M136 52C144 55 150 60 150 64V146C150 151 146 155 141 155H136V52Z" fill="rgba(0,0,0,0.08)" />
            <rect x="96" y="74" width="48" height="58" rx="3" fill={labelColor} />
            <rect x="96" y="118" width="48" height="14" fill={accentColor} />
            <text x="120" y="96" textAnchor="middle" fill={inkColor} fontSize="9.5" fontWeight="700" fontFamily="DM Sans, sans-serif" letterSpacing="0.05em">
              {labelTitle}
            </text>
            <text x="120" y="109" textAnchor="middle" fill={inkColor} fontSize="7.5" fontWeight="500" fontFamily="DM Sans, sans-serif" opacity="0.75">
              {labelSub}
            </text>
          </g>
        )}

        {silhouette === 'carton' && (
          <g>
            <path d="M84 44H142L156 54V152H84V44Z" fill={packColor} />
            <path d="M84 44L104 26H142L156 54H142V44H84Z" fill={accentColor} />
            <path d="M142 44L156 54V152H142V44Z" fill="rgba(0,0,0,0.12)" />
            <rect x="91" y="64" width="44" height="68" rx="3" fill={labelColor} />
            <text x="113" y="95" textAnchor="middle" fill={inkColor} fontSize="10" fontWeight="700" fontFamily="DM Sans, sans-serif" letterSpacing="0.04em">
              {labelTitle}
            </text>
            <text x="113" y="110" textAnchor="middle" fill={inkColor} fontSize="7.5" fontWeight="500" fontFamily="DM Sans, sans-serif" opacity="0.74">
              {labelSub}
            </text>
          </g>
        )}

        {silhouette === 'jar' && (
          <g>
            <rect x="91" y="34" width="58" height="17" rx="4" fill={accentColor} />
            <rect x="82" y="51" width="76" height="101" rx="14" fill={packColor} />
            <rect x="140" y="55" width="16" height="92" rx="8" fill="rgba(255,255,255,0.08)" />
            <rect x="89" y="74" width="62" height="54" rx="4" fill={labelColor} />
            <text x="120" y="98" textAnchor="middle" fill={inkColor} fontSize="12" fontWeight="700" fontFamily="DM Sans, sans-serif" letterSpacing="0.06em">
              {labelTitle}
            </text>
            <text x="120" y="114" textAnchor="middle" fill={inkColor} fontSize="8.5" fontWeight="500" fontFamily="DM Sans, sans-serif" opacity="0.74">
              {labelSub}
            </text>
          </g>
        )}

        {silhouette === 'tube' && (
          <g>
            <path d="M52 72H172L186 80V108L172 116H52C48 116 46 112 46 108V80C46 76 48 72 52 72Z" fill={packColor} />
            <rect x="186" y="83" width="14" height="22" rx="3" fill={labelColor} />
            <rect x="64" y="78" width="96" height="32" rx="3" fill={labelColor} />
            <rect x="52" y="72" width="6" height="44" fill={accentColor} />
            <text x="112" y="93" textAnchor="middle" fill={inkColor} fontSize="11.5" fontWeight="700" fontFamily="DM Sans, sans-serif" letterSpacing="0.06em">
              {labelTitle}
            </text>
            <text x="112" y="105" textAnchor="middle" fill={inkColor} fontSize="8" fontWeight="500" fontFamily="DM Sans, sans-serif" opacity="0.72">
              {labelSub}
            </text>
          </g>
        )}

        {silhouette === 'bar' && (
          <g>
            <rect x="46" y="64" width="148" height="72" rx="8" fill={packColor} />
            <path d="M46 64L60 54H180L194 64H46Z" fill={accentColor} />
            <rect x="62" y="76" width="116" height="48" rx="4" fill={labelColor} />
            <rect x="62" y="114" width="116" height="10" fill={accentColor} />
            <text x="120" y="98" textAnchor="middle" fill={inkColor} fontSize="13" fontWeight="700" fontFamily="DM Sans, sans-serif" letterSpacing="0.06em">
              {labelTitle}
            </text>
            <text x="120" y="110" textAnchor="middle" fill={inkColor} fontSize="8.5" fontWeight="500" fontFamily="DM Sans, sans-serif" opacity="0.72">
              {labelSub}
            </text>
          </g>
        )}

        {silhouette === 'can' && (
          <g>
            <rect x="86" y="34" width="68" height="118" rx="8" fill={packColor} />
            <rect x="86" y="34" width="68" height="10" rx="3" fill={accentColor} />
            <rect x="94" y="64" width="52" height="58" rx="4" fill={labelColor} />
            <text x="120" y="90" textAnchor="middle" fill={inkColor} fontSize="10.5" fontWeight="700" fontFamily="DM Sans, sans-serif">
              {labelTitle}
            </text>
            <text x="120" y="106" textAnchor="middle" fill={inkColor} fontSize="8.5" fontFamily="DM Sans, sans-serif" opacity="0.72">
              {labelSub}
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}

export function ProductVisual({ product, className = '' }: ProductVisualProps) {
  const [imgError, setImgError] = useState(false);

  if (product.image && !imgError) {
    return (
      <div className={`relative overflow-hidden bg-[#EFF3EC] ${className}`}>
        <img
          src={product.image}
          alt={`${product.name} — ${product.brand}`}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgError(true)}
          style={{ objectPosition: product.objectPosition ?? 'center center' }}
          className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  if (product.visual) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <PackIllustration visual={product.visual} />
      </div>
    );
  }

  return (
    <div className={`flex items-center justify-center bg-[#EFF3EC] text-[#103B2B]/50 ${className}`}>
      <div className="flex flex-col items-center gap-2 px-4 text-center">
        <Package className="h-8 w-8" />
        <span className="text-xs font-medium">{product.name}</span>
      </div>
    </div>
  );
}
