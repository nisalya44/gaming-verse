"use client";

import Image from "next/image";
import { useRef, useState } from "react";

export function ScreenshotGallery({ images, title }: { images: string[]; title: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const step = (by: number) => setIndex((i) => (i + by + images.length) % images.length);
  const current = images[index];

  return (
    <>
      <ul className="grid grid-cols-2 gap-3">
        {images.map((src, i) => (
          <li key={src} className={i === 0 ? "col-span-2" : ""}>
            <button
              type="button"
              className="group relative block aspect-video w-full cursor-zoom-in overflow-hidden rounded-xl ring-1 ring-line"
              onClick={() => {
                setIndex(i);
                dialog.current?.showModal();
              }}
            >
              <Image src={src} alt={`${title}, image ${i + 1}`} fill sizes="(min-width: 1024px) 55rem, 100vw" className="object-cover transition duration-500 group-hover:scale-105" />
            </button>
          </li>
        ))}
      </ul>
      <dialog
        ref={dialog}
        aria-label={`${title} image viewer`}
        className="m-auto w-[min(96vw,72rem)] bg-transparent text-soft backdrop:bg-midnight/90"
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") step(1);
          if (event.key === "ArrowLeft") step(-1);
        }}
        onClick={(event) => event.target === event.currentTarget && dialog.current?.close()}
      >
        {current && (
          <div className="relative aspect-video overflow-hidden rounded-xl">
            <Image src={current} alt={`${title}, image ${index + 1} of ${images.length}`} fill sizes="96vw" className="object-contain" />
          </div>
        )}
        <div className="mt-3 flex items-center justify-between gap-3">
          <button type="button" className="btn btn-ghost" onClick={() => step(-1)}>Previous</button>
          <span className="text-sm tabular-nums">{index + 1} of {images.length}</span>
          <div className="flex gap-2">
            <button type="button" className="btn btn-ghost" onClick={() => step(1)}>Next</button>
            <button type="button" className="btn btn-primary" onClick={() => dialog.current?.close()}>Close</button>
          </div>
        </div>
      </dialog>
    </>
  );
}
