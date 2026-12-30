import QRCode from "qrcode";

/** PNG data URL, used inside the generated share images. */
export const qrDataUrl = (text: string, width = 400) =>
  QRCode.toDataURL(text, {
    width,
    margin: 1,
    errorCorrectionLevel: "M",
    color: { dark: "#0a0a0f", light: "#ffffff" },
  });
