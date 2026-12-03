import { ImageResponse } from "next/og";

// iOS home-screen icons can't be transparent: white dot on the site's dark background.
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0c0c0d",
        }}
      >
        <div style={{ width: 64, height: 64, borderRadius: 9999, background: "#ffffff" }} />
      </div>
    ),
    size,
  );
}
