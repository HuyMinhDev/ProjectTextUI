"use client";
import React, { useCallback, useRef, useState } from "react";
import Cropper from "react-easy-crop";
import { getCroppedImg } from "@/common/cropImage";
import type { CroppedAreaPixels } from "@/common/cropImage";

interface ModalProps {
  closeModal: () => void;
  updateAvatar: (avatar: string) => void;
}

export default function ImageCropperNew({
  closeModal,
  updateAvatar,
}: ModalProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [imgSrc, setImgSrc] = useState<string>("");
  const [error, setError] = useState<string>("");

  // crop state for react-easy-crop
  const [crop, setCrop] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [zoom, setZoom] = useState<number>(1);
  const [rotation] = useState<number>(0); // optional
  const [croppedPixels, setCroppedPixels] = useState<CroppedAreaPixels | null>(
    null
  );

  // Frame types - simple examples: none, circle border, colorful frame
  const frames = [
    { id: "none", label: "No frame" },
    { id: "ring", label: "Thin ring" },
    { id: "thick", label: "Thick frame" },
    // You can replace with images overlays later
  ];
  const [selectedFrame, setSelectedFrame] = useState<string>("none");

  const onSelectFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const url = String(reader.result || "");
      const img = new Image();
      img.src = url;
      img.onload = () => {
        if (img.naturalWidth < 96 || img.naturalHeight < 96) {
          setError("Please select an image at least 96x96 px");
          setImgSrc("");
          return;
        }
        setError("");
        setImgSrc(url);
        setZoom(1);
        setCrop({ x: 0, y: 0 });
      };
    };
    reader.readAsDataURL(file);
  };

  const onCropComplete = useCallback(
    (_croppedArea: any, croppedAreaPixels: CroppedAreaPixels) => {
      setCroppedPixels(croppedAreaPixels);
    },
    []
  );

  const handleSave = useCallback(async () => {
    try {
      if (!imgSrc || !croppedPixels) return;
      // get 1x output. Increase scaleFactor to get higher-res avatar (e.g. 2 or 3)
      const dataUrl = await getCroppedImg(imgSrc, croppedPixels, {
        circle: true,
        scaleFactor: 2,
      });
      // optionally overlay frame: simple CSS border/frame is applied in Profile after set
      updateAvatar(dataUrl);
      closeModal();
    } catch (err) {
      console.error(err);
      setError("Cannot crop image. Try again.");
    }
  }, [imgSrc, croppedPixels, updateAvatar, closeModal]);

  return (
    <div className="flex flex-col gap-4">
      <label className="block w-fit">
        <span className="sr-only">Choose profile photo</span>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          onChange={onSelectFile}
          className="block w-full text-sm text-slate-500
          file:mr-4 file:py-1 file:px-2
          file:rounded-full file:border-0
          file:text-xs file:bg-gray-700 file:text-sky-300
          hover:file:bg-gray-600"
        />
      </label>

      {error && <p className="text-red-400 text-sm">{error}</p>}

      {imgSrc ? (
        <div className="flex flex-col md:flex-row gap-4 items-center">
          <div className="relative w-full md:w-[60%] h-[400px] bg-gray-700">
            <Cropper
              image={imgSrc}
              crop={crop}
              zoom={zoom}
              rotation={rotation}
              aspect={1}
              cropShape="round"
              showGrid={false}
              onCropChange={setCrop}
              onZoomChange={setZoom}
              onCropComplete={onCropComplete}
            />
            {/* Frame preview overlay (simple) */}
            {selectedFrame === "ring" && (
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 flex items-center justify-center"
              >
                <div className="w-[60%] h-[60%] rounded-full border-2 border-white/80" />
              </div>
            )}
            {selectedFrame === "thick" && (
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <div className="w-[64%] h-[64%] rounded-full border-6 border-sky-400/90" />
              </div>
            )}
          </div>

          <div className="w-full md:w-[35%] flex flex-col gap-3 items-center">
            <div className="w-[150px] h-[150px] rounded-full overflow-hidden bg-gray-600 flex items-center justify-center">
              {/* live preview: render cropped area by using canvas generation on the fly (cheap way: call getCroppedImg each change is expensive).
                  For simplicity show the entire selected image scaled centered inside circle to represent preview.
                  We'll create a small canvas when user clicks Save for final export. */}
              {imgSrc ? (
                // quick preview: use background-image with object-fit cover and position based on crop & zoom is complex;
                // instead render the original image and rely on final export to be correct.
                <img
                  src={imgSrc}
                  className="w-full h-full object-cover"
                  alt="preview"
                />
              ) : null}
            </div>

            <div className="w-full">
              <label className="text-xs text-slate-300">Zoom</label>
              <input
                type="range"
                min={1}
                max={3}
                step={0.01}
                value={zoom}
                onChange={(e) => setZoom(Number(e.target.value))}
                className="w-full"
              />
            </div>

            <div className="w-full">
              <label className="text-xs text-slate-300">Frame</label>
              <div className="flex gap-2 mt-2">
                {frames.map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setSelectedFrame(f.id)}
                    className={`text-xs px-3 py-1 rounded-full border ${
                      selectedFrame === f.id
                        ? "bg-sky-500 text-white"
                        : "bg-gray-700 text-slate-200"
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex gap-2 mt-2">
              <button
                onClick={() => {
                  setImgSrc("");
                  if (inputRef.current) inputRef.current.value = "";
                }}
                className="px-4 py-2 rounded-2xl text-xs border bg-gray-700"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="px-4 py-2 rounded-2xl text-xs bg-sky-500 hover:bg-sky-600 text-white"
              >
                Save avatar
              </button>
            </div>
          </div>
        </div>
      ) : (
        <p className="text-sm text-slate-300">Chọn ảnh để cắt làm avatar</p>
      )}
    </div>
  );
}
