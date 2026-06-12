export const metadata = {
  title: "Reborn Meal — 위암 환자 식단 케어",
  description: "위암 환자를 위한 치료 단계·증상별 맞춤 식단 추천 및 장보기 목록 앱",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  );
}
