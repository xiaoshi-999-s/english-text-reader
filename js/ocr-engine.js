/* ============================================================================
   Image Preprocessing, Document Scan Enhancement, Rotation & Offline OCR
   ============================================================================ */
(function () {
  'use strict';

  const LexiRead = (window.LexiRead = window.LexiRead || {});

  const MAX_EDGE = 2048;
  const JPEG_QUALITY = 0.88;
  const TESSERACT_CDN = 'https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js';

  let tesseractLoadPromise = null;

  function loadImageFromFile(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('无法读取所选图片文件'));
      reader.onload = () => {
        const img = new Image();
        img.onload = () => resolve({ img, rawDataUrl: reader.result });
        img.onerror = () => reject(new Error(`图片格式暂不支持：${file.name || '未知文件'}`));
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  /**
   * High-contrast document scan filter: cleans yellow indoor paper lighting & shadow
   * so both Tesseract OCR and Vision LLMs read textbook print sharply.
   */
  function applyDocumentScanFilter(ctx, width, height) {
    const imageData = ctx.getImageData(0, 0, width, height);
    const d = imageData.data;
    // Compute luminance histogram to stretch dynamic range cleanly
    let sum = 0;
    const totalPixels = width * height;
    const step = Math.max(1, Math.floor(totalPixels / 12000));
    let samples = 0;
    for (let p = 0; p < totalPixels; p += step) {
      const i = p * 4;
      sum += 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
      samples++;
    }
    const avgLum = samples ? sum / samples : 180;
    const whitePoint = Math.min(245, Math.max(165, avgLum * 1.12));
    const blackPoint = Math.max(18, Math.min(105, avgLum * 0.42));
    const range = Math.max(30, whitePoint - blackPoint);

    for (let i = 0; i < d.length; i += 4) {
      const lum = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
      let v = ((lum - blackPoint) / range) * 255;
      // Gentle S-curve for crisp dark ink on clean white paper
      if (v > 215) v = 255;
      else if (v < 0) v = 0;
      else if (v < 110) v = v * 0.85;
      d[i] = d[i + 1] = d[i + 2] = Math.max(0, Math.min(255, Math.round(v)));
    }
    ctx.putImageData(imageData, 0, 0);
  }

  function renderNormalizedCanvas(img, rotationDeg, enhanced) {
    const rot = ((rotationDeg || 0) % 360 + 360) % 360;
    const swap = rot === 90 || rot === 270;
    const srcW = img.naturalWidth || img.width;
    const srcH = img.naturalHeight || img.height;

    let targetW = srcW;
    let targetH = srcH;
    const maxDim = Math.max(srcW, srcH);
    if (maxDim > MAX_EDGE) {
      const scale = MAX_EDGE / maxDim;
      targetW = Math.round(srcW * scale);
      targetH = Math.round(srcH * scale);
    }

    const canvas = document.createElement('canvas');
    canvas.width = swap ? targetH : targetW;
    canvas.height = swap ? targetW : targetH;

    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.save();
    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.rotate((rot * Math.PI) / 180);
    ctx.drawImage(img, -targetW / 2, -targetH / 2, targetW, targetH);
    ctx.restore();

    if (enhanced) {
      try {
        applyDocumentScanFilter(ctx, canvas.width, canvas.height);
      } catch (_) {}
    }

    const dataUrl = canvas.toDataURL('image/jpeg', JPEG_QUALITY);
    const base64 = dataUrl.split(',')[1] || '';
    return {
      dataUrl,
      base64,
      mimeType: 'image/jpeg',
      width: canvas.width,
      height: canvas.height
    };
  }

  async function processUploadedImage(file) {
    const { img } = await loadImageFromFile(file);
    const normalized = renderNormalizedCanvas(img, 0, false);
    return {
      id: LexiRead.uid('img'),
      name: file.name || `课文照片_${new Date().toLocaleTimeString()}`,
      imgElement: img,
      rotation: 0,
      enhanced: false,
      dataUrl: normalized.dataUrl,
      base64: normalized.base64,
      mimeType: normalized.mimeType,
      width: normalized.width,
      height: normalized.height
    };
  }

  function updatePhotoTransform(photoItem, nextRot, nextEnhanced) {
    const rot = ((nextRot || 0) % 360 + 360) % 360;
    const enh = Boolean(nextEnhanced);
    const normalized = renderNormalizedCanvas(photoItem.imgElement, rot, enh);
    photoItem.rotation = rot;
    photoItem.enhanced = enh;
    photoItem.dataUrl = normalized.dataUrl;
    photoItem.base64 = normalized.base64;
    photoItem.width = normalized.width;
    photoItem.height = normalized.height;
    return photoItem;
  }

  function rotatePhotoItem(photoItem, deltaDeg) {
    return updatePhotoTransform(photoItem, (photoItem.rotation || 0) + deltaDeg, photoItem.enhanced);
  }

  function toggleEnhancePhotoItem(photoItem) {
    return updatePhotoTransform(photoItem, photoItem.rotation || 0, !photoItem.enhanced);
  }

  function loadTesseractScript() {
    if (window.Tesseract) return Promise.resolve(window.Tesseract);
    if (tesseractLoadPromise) return tesseractLoadPromise;

    tesseractLoadPromise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = TESSERACT_CDN;
      script.async = true;
      script.onload = () => {
        if (window.Tesseract) resolve(window.Tesseract);
        else reject(new Error('Tesseract.js 加载失败'));
      };
      script.onerror = () => {
        tesseractLoadPromise = null;
        reject(new Error('无法加载离线 OCR 引擎脚本。若当前完全断网且首次使用，请先粘贴课文文本，或在联网时运行一次 OCR 以便自动缓存供后续离线使用。'));
      };
      document.head.appendChild(script);
    });

    return tesseractLoadPromise;
  }

  /**
   * Clean raw OCR textbook text: fix broken hyphenation, strip stray page numbers & merge soft line wraps
   */
  function cleanOcrText(raw) {
    if (!raw) return '';
    let text = String(raw)
      .replace(/\r\n/g, '\n')
      .replace(/\r/g, '\n')
      // Join hyphenated words across line breaks (e.g. "inter-\nnational" -> "international")
      .replace(/([A-Za-z])-\s*\n\s*([a-z])/g, '$1$2')
      // Normalize fancy quotes & spaces
      .replace(/[“”]/g, '"')
      .replace(/[‘’]/g, "'")
      .replace(/\u00A0/g, ' ')
      // Strip isolated numeric page numbers on their own line
      .replace(/^\s*(?:Page\s*)?\d{1,4}\s*$/gim, '');

    const rawParas = text.split(/\n{2,}/);
    const cleanedParas = rawParas
      .map((para) => {
        const lines = para
          .split('\n')
          .map((l) => l.trim())
          .filter(Boolean);
        if (!lines.length) return '';
        return lines.join(' ').replace(/\s{2,}/g, ' ').trim();
      })
      .filter((p) => p.length > 0);

    return cleanedParas.join('\n\n');
  }

  async function recognizePhotosOffline(photos, onProgress) {
    if (!photos || !photos.length) {
      throw new Error('请先上传至少一张课文照片');
    }
    if (onProgress) onProgress('正在初始化离线 OCR 文字识别引擎…', 6);
    const Tesseract = await loadTesseractScript();

    const texts = [];
    const total = photos.length;

    for (let i = 0; i < total; i++) {
      const photo = photos[i];
      const pageLabel = `第 ${i + 1} / ${total} 页`;
      if (onProgress) onProgress(`正在识别 ${pageLabel}…`, Math.round((i / total) * 100));

      // Automatically use high-contrast document-enhanced image for sharper OCR if not already enhanced
      const ocrInput = photo.enhanced
        ? photo.dataUrl
        : renderNormalizedCanvas(photo.imgElement, photo.rotation || 0, true).dataUrl;

      const result = await Tesseract.recognize(ocrInput, 'eng', {
        logger: (m) => {
          if (m && typeof m.progress === 'number' && onProgress) {
            const overall = Math.round(((i + m.progress) / total) * 100);
            const stageMap = {
              'loading tesseract core': '加载识别核心',
              'initializing tesseract': '初始化识别器',
              'loading language traineddata': '读取英语离线字库',
              'initializing api': '准备版面分析',
              'recognizing text': `识别 ${pageLabel} 英文文本`
            };
            const msg = stageMap[m.status] || `处理 ${pageLabel}`;
            onProgress(msg, Math.max(5, Math.min(99, overall)));
          }
        }
      });

      const pageText = cleanOcrText(result && result.data ? result.data.text : '');
      if (pageText) texts.push(pageText);
    }

    if (onProgress) onProgress('离线文字识别完成', 100);
    return texts.join('\n\n');
  }

  LexiRead.OCR = {
    processUploadedImage,
    rotatePhotoItem,
    toggleEnhancePhotoItem,
    cleanOcrText,
    recognizePhotosOffline
  };
})();
