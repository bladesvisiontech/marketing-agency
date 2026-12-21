import QRCode from "qrcode";

/** Código QR como SVG (se genera en el servidor). */
export async function qrSvg(text: string): Promise<string> {
  return QRCode.toString(text, { type: "svg", margin: 0, color: { dark: "#0a0a0b", light: "#0000" } });
}
