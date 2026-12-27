/* ============================================================================
   Image Preprocessing, Rotation, Compression & Lazy Offline OCR (Tesseract.js)
   ============================================================================ */
(function () {
  'use strict';

  const LexiRead = (window.LexiRead = window.LexiRead || {});

  const MAX_EDGE = 2048;
  const JPEG_QUALITY = 0.86;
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

  function renderNormalizedCanvas(img, rotationDeg) {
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
    const normalized = renderNormalizedCanvas(img, 0);
    return {
      id: LexiRead.uid('img'),
      name: file.name || `课文照片_${new Date().toLocaleTimeString()}`,
      imgElement: img,
      rotation: 0,
      dataUrl: normalized.dataUrl,
      base64: normalized.base64,
      mimeType: normalized.mimeType,
      width: normalized.width,
      height: normalized.height
    };
  }

  function rotatePhotoItem(photoItem, deltaDeg) {
    const nextRot = ((photoItem.rotation || 0) + deltaDeg + 360) % 360;
    const normalized = renderNormalizedCanvas(photoItem.imgElement, nextRot);
    photoItem.rotation = nextRot;
    photoItem.dataUrl = normalized.dataUrl;
    photoItem.base64 = normalized.base64;
    photoItem.width = normalized.width;
    photoItem.height = normalized.height;
    return photoItem;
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
   * Clean raw OCR textbook text: fix broken hyphenated words & soft line wraps
   */
  function cleanOcrText(raw) {
    if (!raw) return '';
    let text = String(raw)
      .replace(/\r\n/g, '\n')
      .replace(/\r/g, '\n')
      // Join hyphenated words across line breaks (e.g. "inter-\nnational" -> "international")
      .replace(/([A-Za-z])-\s*\n\s*([a-z])/g, '$1$2')
      // Normalize fancy quotes & dashes
      .replace(/[“”]/g, '"')
      .replace(/[‘’]/g, "'")
      .replace(/\u00A0/g, ' ');

    // Preserve paragraph breaks (2+ newlines) while merging single line wraps inside a paragraph
    const rawParas = text.split(/\n{2,}/);
    const cleanedParas = rawParas
      .map((para) => {
        const lines = para
          .split('\n')
          .map((l) => l.trim())
          .filter(Boolean);
        if (!lines.length) return '';
        let merged = '';
        for (let i = 0; i < lines.length; i++) {
          const line = lines[i];
          if (!merged) {
            merged = line;
          } else {
            // If previous line looks like a short heading or ends with sentence punctuation AND next starts indented/numbered, keep space cleanly
            merged += ' ' + line;
          }
        }
        return merged.replace(/\s{2,}/g, ' ').trim();
      })
      .filter((p) => p.length > 0);

    return cleanedParas.join('\n\n');
  }

  async function recognizePhotosOffline(photos, onProgress) {
    if (!photos || !photos.length) {
      throw new Error('请先上传至少一张课文照片');
    }
    if (onProgress) onProgress('正在初始化离线 OCR 文字识别引擎（首次运行需缓存英语字库）…', 6);
    const Tesseract = await loadTesseractScript();

    const texts = [];
    const total = photos.length;

    for (let i = 0; i < total; i++) {
      const photo = photos[i];
      const pageLabel = `第 ${i + 1} / ${total} 页`;
      if (onProgress) onProgress(`正在识别 ${pageLabel}…`, Math.round((i / total) * 100));

      const result = await Tesseract.recognize(photo.dataUrl, 'eng', {
        logger: (m) => {
          if (m && typeof m.progress === 'number' && onProgress) {
            const overall = Math.round(((i + m.progress) / total) * 100);
            const stageMap = {
              'loading tesseract core': '加载识别核心',
              'initializing tesseract': '初始化识别器',
              'loading language traineddata': '下载/读取英语离线字库',
              'initializing api': '准备版面分析',
              'recognizing text': `识别 ${pageLabel} 英文文本`
            };
            const msg = stageMap[m.status] || `正在处理 ${pageLabel}`;
            onProgress(msg, Math.max(5, Math.min(99, overall)));
          }
        }
      });

      const pageText = cleanOcrText(result && result.data ? result.data.text : '');
      if (pageText) texts.push(pageText);
    }

    if (onProgress) onProgress('离线文字识别完成！', 100);
    return texts.join('\n\n');
  }

  LexiRead.OCR = {
    processUploadedImage,
    rotatePhotoItem,
    cleanOcrText,
    recognizePhotosOffline
  };
})();
