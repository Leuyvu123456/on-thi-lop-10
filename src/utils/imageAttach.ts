export interface AttachedImage {
  id: string;
  previewUrl: string;
  mimeType: string;
  base64: string;
  sizeBytes: number;
  name: string;
}

export const MAX_ATTACHED_IMAGES = 3;
const MAX_DIMENSION = 1280;
const JPEG_QUALITY = 0.78;
const MAX_INPUT_BYTES = 12 * 1024 * 1024;
const ALLOWED_MIME_RE = /^image\/(png|jpeg|jpg|webp|gif|heic|heif)$/i;

function makeId(): string {
  return `img_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

function readAsDataUrl(file: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Không đọc được tệp ảnh.'));
      }
    };
    reader.onerror = () => reject(new Error('Không đọc được tệp ảnh.'));
    reader.readAsDataURL(file);
  });
}

function loadHtmlImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Định dạng ảnh không được trình duyệt hỗ trợ.'));
    img.src = src;
  });
}

function dataUrlToBase64(dataUrl: string): { mimeType: string; base64: string } {
  const commaIdx = dataUrl.indexOf(',');
  if (commaIdx === -1) {
    return { mimeType: 'image/jpeg', base64: dataUrl };
  }
  const meta = dataUrl.slice(0, commaIdx);
  const base64 = dataUrl.slice(commaIdx + 1);
  const match = meta.match(/^data:([^;]+);base64$/i);
  return {
    mimeType: match?.[1] || 'image/jpeg',
    base64,
  };
}

function canvasToBlob(canvas: HTMLCanvasElement, mimeType: string, quality: number): Promise<Blob | null> {
  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), mimeType, quality);
  });
}

/**
 * Nén nhẹ ảnh ở phía client (giới hạn cạnh tối đa 1280px, JPEG q=0.78) trước khi gửi Gemini API.
 * Luôn tạo previewUrl bằng URL.createObjectURL để caller có thể dọn bằng revokeAttachedImages.
 */
export async function compressImageFile(file: File | Blob, fallbackName = 'anh-bai-lam.jpg'): Promise<AttachedImage> {
  const rawMime = file.type || 'image/jpeg';
  if (!ALLOWED_MIME_RE.test(rawMime)) {
    throw new Error('Chỉ hỗ trợ ảnh PNG, JPG, WEBP hoặc GIF.');
  }
  if (file.size > MAX_INPUT_BYTES) {
    throw new Error('Ảnh quá lớn (tối đa 12 MB). Hãy chọn hoặc chụp lại ảnh gọn hơn.');
  }

  const tempUrl = URL.createObjectURL(file);
  try {
    const img = await loadHtmlImage(tempUrl);
    const srcW = img.naturalWidth || img.width;
    const srcH = img.naturalHeight || img.height;
    const scale = Math.min(1, MAX_DIMENSION / Math.max(srcW, srcH, 1));
    const targetW = Math.max(1, Math.round(srcW * scale));
    const targetH = Math.max(1, Math.round(srcH * scale));

    const canvas = document.createElement('canvas');
    canvas.width = targetW;
    canvas.height = targetH;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Trình duyệt không hỗ trợ xử lý ảnh.');
    }

    // Tô nền trắng tránh PNG trong suốt bị đen khi xuất JPEG
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, targetW, targetH);
    ctx.drawImage(img, 0, 0, targetW, targetH);

    let outputBlob = await canvasToBlob(canvas, 'image/jpeg', JPEG_QUALITY);
    if (!outputBlob) {
      outputBlob = file;
    }

    // Nếu ảnh vẫn khá nặng (> 1.4 MB) thì giảm nhẹ chất lượng thêm 1 mức
    if (outputBlob.size > 1.4 * 1024 * 1024) {
      const smaller = await canvasToBlob(canvas, 'image/jpeg', 0.62);
      if (smaller && smaller.size < outputBlob.size) {
        outputBlob = smaller;
      }
    }

    const dataUrl = await readAsDataUrl(outputBlob);
    const { mimeType, base64 } = dataUrlToBase64(dataUrl);
    const previewUrl = URL.createObjectURL(outputBlob);
    const name = file instanceof File && file.name ? file.name : fallbackName;

    return {
      id: makeId(),
      previewUrl,
      mimeType,
      base64,
      sizeBytes: outputBlob.size,
      name,
    };
  } finally {
    URL.revokeObjectURL(tempUrl);
  }
}

export function extractClipboardImages(clipboardData: DataTransfer | null): File[] {
  if (!clipboardData) return [];
  const files: File[] = [];
  for (let i = 0; i < clipboardData.items.length; i += 1) {
    const item = clipboardData.items[i];
    if (item.kind === 'file' && item.type.startsWith('image/')) {
      const f = item.getAsFile();
      if (f) files.push(f);
    }
  }
  return files;
}

export function revokeAttachedImage(image: AttachedImage): void {
  if (image.previewUrl) {
    URL.revokeObjectURL(image.previewUrl);
  }
}

export function revokeAttachedImages(images: AttachedImage[]): void {
  for (const img of images) {
    revokeAttachedImage(img);
  }
}

export function formatImageSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${Math.round(kb)} KB`;
  return `${(kb / 1024).toFixed(1)} MB`;
}
