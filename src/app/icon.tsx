import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          alignItems: "center",
          background: "#f8fbff",
          border: "2px solid #62c9ef",
          borderRadius: 32,
          color: "#167ea6",
          display: "flex",
          fontSize: 13,
          fontWeight: 700,
          height: "100%",
          justifyContent: "center",
          letterSpacing: 0,
          width: "100%",
        }}
      >
        LN
      </div>
    ),
    size,
  );
}
