import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "아기 MBTI - 우리 아이 미래 성격 유형 테스트";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "linear-gradient(135deg, #FFFBEB 0%, #FEF3C7 50%, #FDE68A 100%)",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "sans-serif",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Decorative circles */}
        <div
          style={{
            position: "absolute",
            top: "-60px",
            left: "-60px",
            width: "200px",
            height: "200px",
            borderRadius: "50%",
            background: "rgba(251, 191, 36, 0.15)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "-80px",
            right: "-80px",
            width: "280px",
            height: "280px",
            borderRadius: "50%",
            background: "rgba(251, 191, 36, 0.12)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: "80px",
            right: "120px",
            fontSize: "48px",
            display: "flex",
          }}
        >
          🧸
        </div>
        <div
          style={{
            position: "absolute",
            bottom: "100px",
            left: "100px",
            fontSize: "42px",
            display: "flex",
          }}
        >
          ⭐
        </div>
        <div
          style={{
            position: "absolute",
            top: "120px",
            left: "140px",
            fontSize: "36px",
            display: "flex",
          }}
        >
          🎀
        </div>
        <div
          style={{
            position: "absolute",
            bottom: "80px",
            right: "160px",
            fontSize: "40px",
            display: "flex",
          }}
        >
          🌙
        </div>

        {/* Main emoji */}
        <div style={{ fontSize: "120px", marginBottom: "16px", display: "flex" }}>
          🍼
        </div>

        {/* Title */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "8px",
          }}
        >
          <div
            style={{
              fontSize: "24px",
              color: "#D97706",
              fontWeight: 500,
              display: "flex",
            }}
          >
            3분 만에 알아보는
          </div>
          <div
            style={{
              fontSize: "56px",
              fontWeight: 900,
              color: "#292524",
              display: "flex",
              gap: "12px",
            }}
          >
            <span>우리 아이</span>
            <span style={{ color: "#F59E0B" }}>미래 MBTI</span>
          </div>
          <div
            style={{
              fontSize: "20px",
              color: "#78716C",
              marginTop: "12px",
              display: "flex",
            }}
          >
            0~3세 아기의 기질로 미래 성격 유형을 알아보세요!
          </div>
        </div>

        {/* Badge */}
        <div
          style={{
            marginTop: "32px",
            background: "rgba(245, 158, 11, 0.2)",
            borderRadius: "999px",
            padding: "8px 24px",
            fontSize: "16px",
            color: "#92400E",
            fontWeight: 600,
            display: "flex",
          }}
        >
          16문항 · 약 3분 소요
        </div>
      </div>
    ),
    { ...size }
  );
}
