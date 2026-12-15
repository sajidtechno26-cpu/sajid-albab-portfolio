import { useRef, useState } from 'react';
import { Camera, RotateCcw, UserRound } from 'lucide-react';
import { BRAND_ASSETS, PROFILE_INFO } from '../data/portfolioContent';

interface PortraitFrameProps {
  imageUrl: string | null;
  onUploadPhoto?: (dataUrl: string | null) => void;
}

export function PortraitFrame({
  imageUrl,
  onUploadPhoto,
}: PortraitFrameProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [imageError, setImageError] = useState(false);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file || !onUploadPhoto) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImageError(false);
        onUploadPhoto(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const hasValidImage = Boolean(imageUrl) && !imageError;
  const isCustomUpload =
    hasValidImage && imageUrl !== BRAND_ASSETS.profilePhotoUrl;

  return (
    <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
      <div className="relative h-44 w-44 overflow-hidden rounded-full border border-white/15 bg-[#090D14] shadow-lg sm:h-52 sm:w-52">
        {hasValidImage ? (
          <img
            src={imageUrl ?? undefined}
            alt={`${PROFILE_INFO.fullName} — Keyword Researcher and Ads Specialist`}
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className={`h-full w-full object-cover ${
              isCustomUpload
                ? 'object-top'
                : 'object-[50%_18%] scale-[1.85] origin-[50%_16%]'
            }`}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <UserRound className="h-12 w-12 text-[#FF6D00]" strokeWidth={1.5} />
          </div>
        )}
      </div>

      <div className="mt-4">
        <p className="font-display text-base font-medium text-[#F8FAFC]">
          {PROFILE_INFO.fullName}
        </p>
        <p className="mt-0.5 text-xs text-[#94A3B8]">
          {isCustomUpload ? 'Custom portrait active' : PROFILE_INFO.location}
        </p>

        {onUploadPhoto && (
          <div className="mt-2.5 flex items-center justify-center gap-4 lg:justify-start">
            <input
              ref={inputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="sr-only"
              aria-label="Update portrait photo"
            />
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="inline-flex min-h-[32px] items-center gap-1.5 text-xs font-medium text-[#94A3B8] transition-colors hover:text-[#FF6D00]"
            >
              <Camera className="h-3.5 w-3.5" />
              <span>{hasValidImage ? 'Replace photo' : 'Upload photo'}</span>
            </button>
            {isCustomUpload && (
              <button
                type="button"
                onClick={() => {
                  setImageError(false);
                  onUploadPhoto(BRAND_ASSETS.profilePhotoUrl);
                }}
                aria-label="Restore default portrait photo"
                className="inline-flex min-h-[32px] items-center gap-1 text-xs text-[#94A3B8] transition-colors hover:text-[#F8FAFC]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Restore</span>
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
