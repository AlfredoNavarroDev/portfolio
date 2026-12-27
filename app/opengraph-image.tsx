import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 24,
          padding: 96,
          background: "#fbfbfa",
          color: "#171412",
        }}
      >
        <div
          style={{
            display: "flex",
            width: 72,
            height: 72,
            alignItems: "center",
            justifyContent: "center",
            borderRadius: 12,
            background: "#a84a14",
            color: "#ffffff",
            fontSize: 32,
            fontWeight: 600,
            fontFamily: "sans-serif",
          }}
        >
          AN
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 64,
            fontFamily: "serif",
            lineHeight: 1.1,
          }}
        >
          Alfredo Navarro Tejeda
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 32,
            color: "#78716c",
            fontFamily: "sans-serif",
          }}
        >
          Desarrollador Backend / Full Stack Jr.
        </div>
      </div>
    ),
    { ...size },
  );
}
