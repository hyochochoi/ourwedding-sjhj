import { useEffect, useRef, useState, type PointerEvent } from "react";
import { ChevronLeft, ChevronRight, LoaderCircle, X } from "lucide-react";
import { Section } from "@/components/wedding/Section";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { WEDDING_PHOTOS as PHOTOS } from "@/lib/wedding-photos";

export function Gallery() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [loadedImageSrc, setLoadedImageSrc] = useState<string | null>(null);
  const [failedImageSrc, setFailedImageSrc] = useState<string | null>(null);
  const swipeStart = useRef<{ x: number; y: number } | null>(null);
  const displayImageRef = useRef<HTMLImageElement>(null);
  const selectedPhoto = selectedIndex === null ? null : PHOTOS[selectedIndex];
  const selectedDisplaySrc = selectedPhoto?.displaySrc;

  useEffect(() => {
    if (selectedIndex === null) return;

    [selectedIndex - 1, selectedIndex + 1].forEach((index) => {
      const photo = PHOTOS[index];
      if (!photo) return;

      const image = new Image();
      image.decoding = "async";
      image.fetchPriority = "low";
      image.src = photo.displaySrc;
    });
  }, [selectedIndex]);

  useEffect(() => {
    const image = displayImageRef.current;
    if (image?.complete && image.naturalWidth > 0 && selectedDisplaySrc) {
      setLoadedImageSrc(selectedDisplaySrc);
    }
  }, [selectedDisplaySrc]);

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || (event.pointerType === "mouse" && event.button !== 0)) return;
    swipeStart.current = { x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function handlePointerUp(event: PointerEvent<HTMLDivElement>) {
    const start = swipeStart.current;
    swipeStart.current = null;
    if (!start || selectedIndex === null) return;

    const deltaX = event.clientX - start.x;
    const deltaY = event.clientY - start.y;
    if (Math.abs(deltaX) < 48 || Math.abs(deltaX) < Math.abs(deltaY)) return;

    setSelectedIndex((index) =>
      index === null
        ? null
        : Math.min(PHOTOS.length - 1, Math.max(0, index + (deltaX < 0 ? 1 : -1))),
    );
  }

  function moveSelectedPhoto(direction: -1 | 1) {
    setSelectedIndex((index) =>
      index === null ? null : Math.min(PHOTOS.length - 1, Math.max(0, index + direction)),
    );
  }

  return (
    <Section eyebrow="Gallery" title="우리의 순간">
      <div className="grid grid-cols-3 gap-1.5" onContextMenu={(e) => e.preventDefault()}>
        {PHOTOS.map((photo, i) => (
          <figure key={i} className="overflow-hidden rounded-lg border border-border">
            <button
              type="button"
              className="block w-full cursor-pointer"
              aria-label={`${photo.alt} 크게 보기`}
              onClick={() => {
                setFailedImageSrc(null);
                setSelectedIndex(i);
              }}
            >
              <img
                src={photo.previewSrc}
                alt={photo.alt}
                loading="lazy"
                decoding="async"
                width={640}
                height={640}
                draggable={false}
                className="no-zoom aspect-square w-full object-cover"
              />
            </button>
          </figure>
        ))}
      </div>
      <Dialog
        open={selectedPhoto !== null}
        onOpenChange={(open) => {
          if (open) return;
          setSelectedIndex(null);
          setFailedImageSrc(null);
          swipeStart.current = null;
        }}
      >
        <DialogContent
          hideClose
          className="w-[calc(100%-1rem)] max-w-[900px] border-0 bg-transparent p-2 shadow-none sm:rounded-none"
          onContextMenu={(event) => event.preventDefault()}
        >
          <DialogTitle className="sr-only">웨딩 사진 크게 보기</DialogTitle>
          <DialogDescription className="sr-only">{selectedPhoto?.alt ?? ""}</DialogDescription>
          {selectedPhoto && (
            <div
              className="relative flex touch-pan-y justify-center overflow-visible rounded-xl"
              onPointerDown={handlePointerDown}
              onPointerUp={handlePointerUp}
              onPointerCancel={() => {
                swipeStart.current = null;
              }}
              onKeyDown={(event) => {
                if (event.key === "ArrowRight") {
                  moveSelectedPhoto(1);
                } else if (event.key === "ArrowLeft") {
                  moveSelectedPhoto(-1);
                }
              }}
              tabIndex={0}
              aria-label="화살표 버튼을 누르거나 사진을 좌우로 끌어 넘겨 볼 수 있습니다"
            >
              <DialogClose
                type="button"
                aria-label="사진 크게 보기 닫기"
                onPointerDown={(event) => event.stopPropagation()}
                className="absolute -right-1 -top-12 z-40 flex size-11 items-center justify-center rounded-full bg-black/70 text-white shadow-lg ring-1 ring-white/30 transition-colors hover:bg-black/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:-right-12 sm:top-0"
              >
                <X className="size-6" aria-hidden="true" />
              </DialogClose>
              <img
                src={selectedPhoto.previewSrc}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-30 blur-xl"
              />
              <img
                key={selectedPhoto.displaySrc}
                ref={displayImageRef}
                src={selectedPhoto.displaySrc}
                alt={selectedPhoto.alt}
                width={selectedPhoto.width}
                height={selectedPhoto.height}
                draggable={false}
                loading="eager"
                decoding="async"
                fetchPriority="high"
                onLoad={() => setLoadedImageSrc(selectedPhoto.displaySrc)}
                onError={() => setFailedImageSrc(selectedPhoto.displaySrc)}
                className={`no-zoom relative z-10 max-h-[88svh] w-auto max-w-full select-none object-contain transition-opacity duration-200 ${
                  loadedImageSrc === selectedPhoto.displaySrc ? "opacity-100" : "opacity-0"
                }`}
              />
              {loadedImageSrc !== selectedPhoto.displaySrc && (
                <div
                  className="absolute inset-0 z-20 flex items-center justify-center bg-black/20 text-sm text-white"
                  role="status"
                >
                  {failedImageSrc === selectedPhoto.displaySrc ? (
                    "사진을 불러오지 못했습니다."
                  ) : (
                    <>
                      <LoaderCircle className="mr-2 size-5 animate-spin" aria-hidden="true" />
                      사진을 불러오는 중...
                    </>
                  )}
                </div>
              )}
              <button
                type="button"
                aria-label="이전 사진"
                disabled={selectedIndex === 0}
                onPointerDown={(event) => event.stopPropagation()}
                onClick={() => moveSelectedPhoto(-1)}
                className="absolute left-2 top-1/2 z-30 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 text-white transition-colors hover:bg-black/65 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white disabled:opacity-30"
              >
                <ChevronLeft className="size-6" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="다음 사진"
                disabled={selectedIndex === PHOTOS.length - 1}
                onPointerDown={(event) => event.stopPropagation()}
                onClick={() => moveSelectedPhoto(1)}
                className="absolute right-2 top-1/2 z-30 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 text-white transition-colors hover:bg-black/65 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white disabled:opacity-30"
              >
                <ChevronRight className="size-6" aria-hidden="true" />
              </button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </Section>
  );
}
