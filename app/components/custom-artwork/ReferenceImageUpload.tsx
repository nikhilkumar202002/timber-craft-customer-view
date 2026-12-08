"use client";

import React, { useEffect, useRef, useState } from "react";
import { FiUploadCloud, FiX, FiImage } from "react-icons/fi";

export interface ReferenceFile {
  id: string;
  file: File;
  url: string;
}

interface ReferenceImageUploadProps {
  files: ReferenceFile[];
  onChange: (files: ReferenceFile[]) => void;
  maxFiles?: number;
  maxSizeMb?: number;
}

export default function ReferenceImageUpload({
  files,
  onChange,
  maxFiles = 5,
  maxSizeMb = 10,
}: ReferenceImageUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Release preview URLs when the component unmounts.
  const filesRef = useRef(files);
  useEffect(() => {
    filesRef.current = files;
  }, [files]);
  useEffect(() => () => filesRef.current.forEach((f) => URL.revokeObjectURL(f.url)), []);

  const addFiles = (list: FileList | null) => {
    if (!list) return;
    setError(null);
    const incoming = Array.from(list);
    const accepted: ReferenceFile[] = [];

    for (const file of incoming) {
      if (!file.type.startsWith("image/")) {
        setError(`${file.name} isn't an image.`);
        continue;
      }
      if (file.size > maxSizeMb * 1024 * 1024) {
        setError(`${file.name} is larger than ${maxSizeMb} MB.`);
        continue;
      }
      if (files.length + accepted.length >= maxFiles) {
        setError(`You can attach up to ${maxFiles} images.`);
        break;
      }
      accepted.push({ id: `${file.name}-${file.size}-${file.lastModified}`, file, url: URL.createObjectURL(file) });
    }
    if (accepted.length) onChange([...files, ...accepted]);
  };

  const remove = (id: string) => {
    const target = files.find((f) => f.id === id);
    if (target) URL.revokeObjectURL(target.url);
    onChange(files.filter((f) => f.id !== id));
  };

  return (
    <div>
      <div
        role="button"
        tabIndex={0}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          addFiles(e.dataTransfer.files);
        }}
        className={`flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-10 text-center transition-colors ${
          dragging ? "border-amber-700 bg-amber-50" : "border-neutral-300 bg-neutral-50/60 hover:border-neutral-500 hover:bg-white"
        }`}
      >
        <div className="flex size-12 items-center justify-center rounded-xl bg-white border border-neutral-200 text-amber-800 shadow-xs">
          <FiUploadCloud className="size-6" />
        </div>
        <p className="mt-3 text-sm font-semibold text-neutral-900">
          Drag photos here or <span className="text-amber-900 underline underline-offset-2">browse</span>
        </p>
        <p className="mt-1 text-[11px] text-neutral-500">
          Sketches, reference photos or inspiration · JPG, PNG, HEIC · up to {maxFiles} images, {maxSizeMb} MB each
        </p>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          className="sr-only"
          aria-label="Upload reference images"
          onChange={(e) => {
            addFiles(e.target.files);
            e.target.value = "";
          }}
        />
      </div>

      {error && <p role="alert" className="mt-2 text-[11px] font-medium text-red-600">{error}</p>}

      {files.length > 0 && (
        <ul className="mt-4 grid grid-cols-3 sm:grid-cols-5 gap-3">
          {files.map((f) => (
            <li key={f.id} className="group relative aspect-square overflow-hidden rounded-xl border border-neutral-200 bg-neutral-100">
              {/* eslint-disable-next-line @next/next/no-img-element -- local blob preview */}
              <img src={f.url} alt={f.file.name} className="size-full object-cover" />
              <button
                type="button"
                onClick={() => remove(f.id)}
                aria-label={`Remove ${f.file.name}`}
                className="absolute top-1.5 right-1.5 flex size-6 items-center justify-center rounded-full bg-neutral-950/80 text-white transition-colors hover:bg-red-600"
              >
                <FiX className="size-3.5" />
              </button>
            </li>
          ))}
          {files.length < maxFiles && (
            <li>
              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                className="flex aspect-square w-full flex-col items-center justify-center gap-1 rounded-xl border border-dashed border-neutral-300 text-[11px] font-semibold text-neutral-500 hover:border-neutral-500 hover:text-neutral-900"
              >
                <FiImage className="size-4" />
                Add
              </button>
            </li>
          )}
        </ul>
      )}
    </div>
  );
}
