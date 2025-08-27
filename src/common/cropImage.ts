export type CroppedAreaPixels = {
  width: number;
  height: number;
  x: number;
  y: number;
};

/**
 * Trả về dataUrl PNG (circular nếu circle=true) từ image source và crop pixel area.
 * scaleFactor dùng để tăng kích thước output nếu muốn (ví dụ 2 để xuất 2x).
 */
export async function getCroppedImg(
  imageSrc: string,
  crop: CroppedAreaPixels,
  options?: { circle?: boolean; scaleFactor?: number }
): Promise<string> {
  const { circle = true, scaleFactor = 1 } = options || {};
  const img = await loadImage(imageSrc);

  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Cannot get canvas context");

  const sw = crop.width * scaleFactor;
  const sh = crop.height * scaleFactor;

  canvas.width = Math.max(1, Math.floor(sw));
  canvas.height = Math.max(1, Math.floor(sh));

  ctx.imageSmoothingQuality = "high";

  // draw the cropped region onto an offscreen canvas
  ctx.save();

  if (circle) {
    // clip to circle
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const r = Math.min(cx, cy);
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, 2 * Math.PI);
    ctx.closePath();
    ctx.clip();
  }

  // drawImage parameters:
  // sx, sy, sWidth, sHeight, dx, dy, dWidth, dHeight
  ctx.drawImage(
    img,
    Math.max(0, crop.x),
    Math.max(0, crop.y),
    crop.width,
    crop.height,
    0,
    0,
    canvas.width,
    canvas.height
  );

  ctx.restore();

  // If you want a transparent background for circular avatar, PNG is fine.
  return canvas.toDataURL("image/png");
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((res, rej) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => res(img);
    img.onerror = (e) => rej(e);
    img.src = src;
  });
}
