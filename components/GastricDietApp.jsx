"use client";

import { storage } from "../lib/storage";
import { useState, useEffect } from "react";

const STAGES = ["수술 전", "수술 후 초기", "회복기", "장기 관리기"];
const SYMPTOMS = ["소화 불량", "덤핑 증후군", "식욕 부진", "구역·구토", "체중 감소", "없음"];
const MEAL_COUNTS = ["3회", "4회", "5회", "6회"];
const SNACK_COUNTS = ["0회", "1회", "2회", "3회"];

// 테마: 그린 / 뉴트럴 / 다크
const THEMES = [
  { key: "green", name: "그린", primary: "#2e7d32", dark: "#1b5e20", light: "#e8f5e9", bg: "#f4f8f4", border: "#cfe0d2", cardBg: "#ffffff", text: "#1a1a1a", sub: "#555555", headerBg: "#2e7d32", added: "#eef0ee" },
  { key: "neutral", name: "뉴트럴", primary: "#78716c", dark: "#57534e", light: "#efece8", bg: "#faf9f7", border: "#e3ded7", cardBg: "#ffffff", text: "#1c1917", sub: "#6b6157", headerBg: "#78716c", added: "#efece8" },
  { key: "dark", name: "다크", primary: "#5cb85f", dark: "#3a8f3d", light: "#1f2a20", bg: "#14161a", border: "#2c333b", cardBg: "#1e232a", text: "#eceff1", sub: "#9aa4ad", headerBg: "#1a1d22", added: "#262c33" },
];

const tagColors = {
  "고단백": "#2e7d32", "저지방": "#1565c0", "소화용이": "#e65100",
  "철분보충": "#c62828", "비타민C": "#6a1b9a", "칼슘보충": "#00838f",
  "에너지보충": "#ef6c00", "항산화": "#558b2f",
};

// ── 리본 로고 ──
function RibbonLogo() {
  return (
    <svg width="17" height="21" viewBox="0 0 20 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0 }}>
      {/* 왼쪽 날개 */}
      <path d="M10 11.5 C9.5 7.8 4.8 5.8 2.8 8.5 C1.3 10.6 4.2 13.8 10 11.5 Z" fill="rgba(255,255,255,0.88)"/>
      {/* 오른쪽 날개 */}
      <path d="M10 11.5 C10.5 7.8 15.2 5.8 17.2 8.5 C18.7 10.6 15.8 13.8 10 11.5 Z" fill="rgba(255,255,255,0.88)"/>
      {/* 중앙 매듭 */}
      <ellipse cx="10" cy="11.5" rx="2.3" ry="2.6" fill="white"/>
      {/* 왼쪽 꼬리 */}
      <path d="M9 13.8 L6.8 21.5 L10 18.8" fill="none" stroke="rgba(255,255,255,0.80)" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"/>
      {/* 오른쪽 꼬리 */}
      <path d="M11 13.8 L13.2 21.5 L10 18.8" fill="none" stroke="rgba(255,255,255,0.80)" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

// ── SVG 일러스트 아이콘 ──
function Icon({ name, size = 24 }) {
  const p = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", xmlns: "http://www.w3.org/2000/svg" };
  switch (name) {
    case "fish": return <svg {...p}><ellipse cx="10" cy="12" rx="7" ry="4.5" fill="#e8895f" /><path d="M16 12 L22 8 V16 Z" fill="#e08152" /><circle cx="7" cy="11" r="1.1" fill="#3a2a22" /></svg>;
    case "chicken": return <svg {...p}><circle cx="9" cy="9" r="5.5" fill="#cf9b5e" /><line x1="12.5" y1="12.5" x2="19" y2="19" stroke="#efe3cd" strokeWidth="3" strokeLinecap="round" /><circle cx="20" cy="20" r="1.9" fill="#efe3cd" /></svg>;
    case "beef": return <svg {...p}><rect x="4" y="7" width="16" height="10" rx="5" fill="#d98a8a" /><path d="M8 12 q3 -2.5 8 0" stroke="#f3d3cc" strokeWidth="1.6" fill="none" strokeLinecap="round" /></svg>;
    case "egg": return <svg {...p}><ellipse cx="12" cy="13" rx="6" ry="7" fill="#fbfbf3" stroke="#e6e6d6" strokeWidth="1" /><circle cx="12" cy="14" r="3" fill="#f7c948" /></svg>;
    case "tofu": return <svg {...p}><rect x="5" y="7" width="14" height="11" rx="2" fill="#f3f3ea" /><rect x="5" y="7" width="14" height="3.2" rx="1.6" fill="#e2e2d0" /></svg>;
    case "sweetpotato": return <svg {...p}><ellipse cx="12" cy="12" rx="8" ry="5" fill="#9c5a7a" /><ellipse cx="17.5" cy="11" rx="2.4" ry="3" fill="#e8a04e" /></svg>;
    case "potato": return <svg {...p}><ellipse cx="12" cy="12" rx="7.5" ry="5.5" fill="#d2a868" /><circle cx="9" cy="11" r="0.7" fill="#a07c44" /><circle cx="14" cy="13" r="0.7" fill="#a07c44" /><circle cx="13" cy="10" r="0.6" fill="#a07c44" /></svg>;
    case "pumpkin": return <svg {...p}><circle cx="12" cy="13" r="7" fill="#e8821e" /><rect x="11" y="4" width="2" height="4" rx="1" fill="#5a8f3a" /><path d="M9 7.5 q-1.5 5.5 0 11 M15 7.5 q1.5 5.5 0 11" stroke="#c96a12" strokeWidth="1" fill="none" /></svg>;
    case "greens": return <svg {...p}><path d="M5 19 C5 9 14 5 19 5 C19 15 10 19 5 19 Z" fill="#4caf50" /><path d="M7.5 16.5 L16 8" stroke="#2f7a33" strokeWidth="1.3" /></svg>;
    case "broccoli": return <svg {...p}><circle cx="9" cy="8.5" r="3.6" fill="#3d8b40" /><circle cx="14.5" cy="7.5" r="3.6" fill="#3d8b40" /><circle cx="12" cy="11" r="3.8" fill="#46a049" /><rect x="10.4" y="12" width="3.2" height="7" rx="1.4" fill="#cdd6a0" /></svg>;
    case "dairy": return <svg {...p}><path d="M8 5 H16 L15 19 H9 Z" fill="#ffffff" stroke="#cfd2d8" strokeWidth="1" /><path d="M8.45 9.5 H15.55 L15 19 H9 Z" fill="#e9f1f7" /></svg>;
    case "cheese": return <svg {...p}><path d="M4 14.5 L19 8 L20 14.5 Z" fill="#f3c33b" /><circle cx="12" cy="12.6" r="1" fill="#dba91f" /><circle cx="16" cy="11.6" r="0.8" fill="#dba91f" /></svg>;
    case "apple": return <svg {...p}><circle cx="12" cy="14" r="6.5" fill="#e0443e" /><rect x="11.4" y="5" width="1.3" height="4.2" rx="0.6" fill="#7a4a2a" /><path d="M13 7 q3 -2 4.2 0 q-2 2.2 -4.2 0 Z" fill="#4caf50" /></svg>;
    case "pear": return <svg {...p}><path d="M12 6 C13.8 6 13.6 9.5 13.2 10.8 C16 12.6 16 18 12 19 C8 18 8 12.6 10.8 10.8 C10.4 9.5 10.2 6 12 6 Z" fill="#9bbf4d" /><rect x="11.5" y="3.5" width="1.1" height="3" rx="0.5" fill="#7a4a2a" /></svg>;
    case "banana": return <svg {...p}><path d="M6 7 C6.5 15 11 18 18 17 C13.5 16.5 9.5 13.5 9 7 Z" fill="#f3cf3e" stroke="#d9b21f" strokeWidth="0.8" /></svg>;
    case "nuts": return <svg {...p}><ellipse cx="10" cy="12" rx="2.6" ry="4.2" fill="#caa06a" /><ellipse cx="14" cy="13" rx="2.6" ry="4.2" fill="#b3884e" /></svg>;
    case "drink": return <svg {...p}><rect x="7.5" y="8" width="9" height="11" rx="2" fill="#ffffff" stroke="#cfd2d8" /><rect x="8.1" y="11.5" width="7.8" height="7" rx="1" fill="#f0d9b0" /><line x1="13" y1="8" x2="16" y2="3.5" stroke="#e0443e" strokeWidth="1.6" strokeLinecap="round" /></svg>;
    case "salad": return <svg {...p}><path d="M4 11 H20 A8 8 0 0 1 4 11 Z" fill="#ffffff" stroke="#cfd2d8" /><circle cx="9" cy="11" r="2" fill="#4caf50" /><circle cx="13" cy="10.5" r="2" fill="#67bb6a" /><circle cx="16" cy="12" r="1.6" fill="#e0443e" /></svg>;
    case "porridge": return <svg {...p}><path d="M4 11 H20 A8 8 0 0 1 4 11 Z" fill="#ffffff" stroke="#cfd2d8" /><path d="M6.5 11 H17.5 A5.5 5.5 0 0 1 6.5 11 Z" fill="#f3efe2" /><path d="M10 6 q1.2 -2 0 -3.5 M14 6 q1.2 -2 0 -3.5" stroke="#c7c7c7" strokeWidth="1.2" fill="none" strokeLinecap="round" /></svg>;
    case "rice": return <svg {...p}><path d="M4 12 H20 A8 8 0 0 1 4 12 Z" fill="#ffffff" stroke="#cfd2d8" /><path d="M6.5 12 A5.5 4.5 0 0 1 17.5 12 Z" fill="#fafafa" /><circle cx="10" cy="10.6" r="0.5" fill="#d8d8d8" /><circle cx="13" cy="10" r="0.5" fill="#d8d8d8" /><circle cx="14.5" cy="11" r="0.5" fill="#d8d8d8" /></svg>;
    case "plate": return <svg {...p}><circle cx="12" cy="12" r="8" fill="#ffffff" stroke="#cfd2d8" /><circle cx="12" cy="12" r="5" fill="none" stroke="#e6e6ea" /></svg>;
    case "tomato": return <svg {...p}><circle cx="12" cy="14" r="6.5" fill="#e0443e" /><path d="M9 8 l2 2 M15 8 l-2 2" stroke="#4caf50" strokeWidth="1.6" strokeLinecap="round" /><circle cx="12" cy="8" r="1.6" fill="#4caf50" /></svg>;
    case "carrot": return <svg {...p}><path d="M7 9 H17 L12 21 Z" fill="#e8821e" /><path d="M9 8.5 L7 4 M12 8.5 L12 3 M15 8.5 L17 4" stroke="#4caf50" strokeWidth="1.8" strokeLinecap="round" /></svg>;
    case "bread": return <svg {...p}><path d="M5 12 a7 5 0 0 1 14 0 V17 a1 1 0 0 1 -1 1 H6 a1 1 0 0 1 -1 -1 Z" fill="#cf9b5e" /><path d="M5.5 13 H18.5" stroke="#a9744f" strokeWidth="1" /></svg>;
    case "citrus": return <svg {...p}><circle cx="12" cy="12" r="7" fill="#f29b30" /><path d="M12 5 V19 M5 12 H19 M7.2 7.2 L16.8 16.8 M16.8 7.2 L7.2 16.8" stroke="#fff2dd" strokeWidth="0.8" /></svg>;
    // UI 아이콘 (currentColor)
    case "palette": return <svg {...p}><path d="M12 3.5 a8.5 8.5 0 1 0 0 17 c1.4 0 1.9-1 1.2-1.9 -.6-.9 .1-2 1.2-2 H17 a3.8 3.8 0 0 0 3.8-3.8 C20.8 6.8 16.8 3.5 12 3.5 Z" fill="none" stroke="currentColor" strokeWidth="1.5" /><circle cx="7.5" cy="11" r="1.1" fill="currentColor" /><circle cx="10" cy="7.5" r="1.1" fill="currentColor" /><circle cx="14.5" cy="7.5" r="1.1" fill="currentColor" /></svg>;
    case "cart": return <svg {...p}><path d="M3 4 H5 L7.5 15 H17 L19 7 H6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /><circle cx="9" cy="19" r="1.4" fill="currentColor" /><circle cx="16.5" cy="19" r="1.4" fill="currentColor" /></svg>;
    case "shuffle": return <svg {...p}><path d="M5 8.5 A7 7 0 0 1 17 6.5 M17 3.5 V7 H13.5" stroke="currentColor" strokeWidth="1.7" fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d="M19 15.5 A7 7 0 0 1 7 17.5 M7 20.5 V17 H10.5" stroke="currentColor" strokeWidth="1.7" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>;
    case "check": return <svg {...p}><path d="M5 12.5 L9.5 17 L19 6.5" stroke="currentColor" strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>;
    case "warning": return <svg {...p}><path d="M12 4 L21 19 H3 Z" fill="#ffc107" /><rect x="11" y="9" width="2" height="5" rx="1" fill="#7a5b00" /><circle cx="12" cy="16.4" r="1.2" fill="#7a5b00" /></svg>;
    case "basket": return <svg {...p}><path d="M4 9 H20 L18 19 H6 Z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /><path d="M8.5 9 L10.5 4 M15.5 9 L13.5 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>;
    case "fridge": return <svg {...p}><rect x="5" y="2.5" width="14" height="19" rx="2.5" fill="none" stroke="currentColor" strokeWidth="1.7"/><line x1="5" y1="10.5" x2="19" y2="10.5" stroke="currentColor" strokeWidth="1.7"/><line x1="9.5" y1="6" x2="9.5" y2="9" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/><line x1="9.5" y1="14" x2="9.5" y2="18.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/></svg>;
    default: return <svg {...p}><circle cx="12" cy="12" r="8" fill="#ffffff" stroke="#cfd2d8" /></svg>;
  }
}

// 메뉴명 → 아이콘 (구체적 재료 우선)
const FOOD_ICON = [
  ["연어", "fish"], ["가자미", "fish"], ["대구", "fish"], ["고등어", "fish"], ["도미", "fish"], ["광어", "fish"], ["명태", "fish"], ["북어", "fish"], ["전복", "fish"], ["어묵", "fish"], ["흰살생선", "fish"], ["생선", "fish"],
  ["닭", "chicken"],
  ["소고기", "beef"], ["갈비", "beef"], ["돼지", "beef"], ["곰탕", "beef"],
  ["스크램블", "egg"], ["메추리알", "egg"], ["계란", "egg"], ["달걀", "egg"],
  ["두부", "tofu"],
  ["고구마", "sweetpotato"], ["감자", "potato"], ["단호박", "pumpkin"], ["호박", "pumpkin"],
  ["브로콜리", "broccoli"],
  ["배추", "greens"], ["시금치", "greens"], ["미역", "greens"], ["나물", "greens"], ["애호박", "greens"], ["김", "greens"],
  ["요거트", "dairy"], ["두유", "dairy"], ["우유", "dairy"], ["스무디", "dairy"], ["푸딩", "dairy"],
  ["치즈", "cheese"],
  ["사과", "apple"], ["배", "pear"], ["바나나", "banana"],
  ["귤", "citrus"], ["오렌지", "citrus"],
  ["잣", "nuts"], ["견과", "nuts"], ["아몬드", "nuts"], ["호두", "nuts"],
  ["토마토", "tomato"], ["당근", "carrot"],
  ["카스텔라", "bread"], ["빵", "bread"], ["토스트", "bread"],
  ["영양음료", "drink"], ["음료", "drink"],
  ["샐러드", "salad"],
  ["오트밀", "porridge"], ["리조또", "porridge"], ["수프", "porridge"], ["스튜", "porridge"], ["죽", "porridge"], ["미음", "porridge"], ["누룽지", "porridge"], ["국", "porridge"], ["탕", "porridge"],
  ["밥", "rice"],
];
function menuIcon(name) {
  for (const [kw, ic] of FOOD_ICON) if (name.includes(kw)) return ic;
  return "plate";
}

const FOODS = [
  { name: "흰죽", kcal: 220, type: "meal", tags: ["소화용이", "에너지보충"], ing: ["쌀", "물"], stages: ["수술 후 초기", "회복기"], good: ["소화 불량", "구역·구토"] },
  { name: "누룽지 미음", kcal: 200, type: "meal", tags: ["소화용이", "에너지보충"], ing: ["누룽지", "물"], stages: ["수술 후 초기", "회복기"], good: ["소화 불량"] },
  { name: "두부 미음", kcal: 180, type: "meal", tags: ["고단백", "소화용이"], ing: ["연두부", "쌀", "물"], stages: ["수술 후 초기", "회복기"], good: ["소화 불량", "구역·구토"] },
  { name: "계란찜", kcal: 130, type: "meal", tags: ["고단백", "소화용이"], ing: ["계란", "물", "소금"], stages: ["수술 후 초기", "회복기", "장기 관리기"], good: ["소화 불량", "덤핑 증후군"] },
  { name: "흰살생선 죽", kcal: 240, type: "meal", tags: ["고단백", "저지방", "소화용이"], ing: ["쌀", "대구살", "당근"], stages: ["수술 후 초기", "회복기"], good: ["소화 불량", "덤핑 증후군"] },
  { name: "닭가슴살 죽", kcal: 250, type: "meal", tags: ["고단백", "소화용이"], ing: ["쌀", "닭가슴살", "당근"], stages: ["수술 후 초기", "회복기"], good: ["체중 감소", "식욕 부진"] },
  { name: "단호박죽", kcal: 200, type: "meal", tags: ["소화용이", "항산화"], ing: ["단호박", "쌀", "물"], stages: ["수술 후 초기", "회복기"], avoid: ["덤핑 증후군"], good: ["소화 불량"] },
  { name: "으깬 감자", kcal: 190, type: "meal", tags: ["소화용이", "에너지보충"], ing: ["감자", "우유 약간"], stages: ["수술 후 초기", "회복기"], good: ["식욕 부진", "체중 감소"] },
  { name: "부드러운 닭죽", kcal: 260, type: "meal", tags: ["고단백", "소화용이"], ing: ["쌀", "닭고기", "대파"], stages: ["수술 후 초기", "회복기"], good: ["소화 불량", "식욕 부진"] },
  { name: "두부 계란탕과 미음", kcal: 210, type: "meal", tags: ["고단백", "소화용이"], ing: ["연두부", "계란", "쌀"], stages: ["수술 후 초기", "회복기"], good: ["구역·구토", "소화 불량"] },
  { name: "감자 닭고기 수프", kcal: 230, type: "meal", tags: ["고단백", "에너지보충", "소화용이"], ing: ["감자", "닭가슴살", "우유 약간"], stages: ["수술 후 초기", "회복기"], good: ["식욕 부진"] },
  { name: "브로콜리 두부 수프", kcal: 200, type: "meal", tags: ["고단백", "소화용이", "항산화"], ing: ["브로콜리", "연두부"], stages: ["수술 후 초기", "회복기"], good: ["소화 불량"] },
  { name: "애호박 계란죽", kcal: 220, type: "meal", tags: ["고단백", "소화용이"], ing: ["쌀", "애호박", "계란"], stages: ["수술 후 초기", "회복기"], good: ["소화 불량"] },
  { name: "흰살생선 무죽", kcal: 230, type: "meal", tags: ["고단백", "저지방", "소화용이"], ing: ["대구살", "무", "쌀"], stages: ["수술 후 초기", "회복기"], good: ["덤핑 증후군", "구역·구토"] },
  { name: "잣 미음", kcal: 210, type: "meal", tags: ["에너지보충", "소화용이"], ing: ["잣", "쌀"], stages: ["수술 후 초기", "회복기"], good: ["체중 감소"] },
  { name: "전복죽", kcal: 280, type: "meal", tags: ["고단백", "에너지보충", "소화용이"], ing: ["전복", "쌀"], stages: ["회복기", "장기 관리기", "수술 전"], good: ["식욕 부진", "체중 감소"] },
  { name: "소고기 야채죽", kcal: 280, type: "meal", tags: ["고단백", "철분보충", "소화용이"], ing: ["쌀", "다진 소고기", "애호박", "당근"], stages: ["회복기", "장기 관리기"], good: ["체중 감소", "소화 불량"] },
  { name: "닭안심 채소죽", kcal: 270, type: "meal", tags: ["고단백", "소화용이"], ing: ["쌀", "닭안심", "당근"], stages: ["회복기", "장기 관리기"], good: ["식욕 부진", "소화 불량"] },
  { name: "대구살 무국과 진밥", kcal: 270, type: "meal", tags: ["고단백", "저지방", "소화용이"], ing: ["대구살", "무", "쌀"], stages: ["회복기", "장기 관리기"], good: ["구역·구토", "덤핑 증후군"] },
  { name: "북어국과 진밥", kcal: 260, type: "meal", tags: ["고단백", "소화용이"], ing: ["북어", "무", "쌀"], stages: ["회복기", "장기 관리기"], good: ["구역·구토", "소화 불량"] },
  { name: "두부조림과 진밥", kcal: 300, type: "meal", tags: ["고단백", "저지방"], ing: ["두부", "간장", "대파", "쌀"], stages: ["회복기", "장기 관리기", "수술 전"], good: ["덤핑 증후군"] },
  { name: "흰살생선 찜과 진밥", kcal: 290, type: "meal", tags: ["고단백", "저지방"], ing: ["대구살", "무", "생강", "쌀"], stages: ["회복기", "장기 관리기", "수술 전"], good: ["덤핑 증후군", "구역·구토"] },
  { name: "가자미 살 조림과 진밥", kcal: 290, type: "meal", tags: ["고단백", "저지방"], ing: ["가자미", "무", "간장", "쌀"], stages: ["회복기", "장기 관리기", "수술 전"], good: ["덤핑 증후군", "구역·구토"] },
  { name: "달걀 야채 스크램블", kcal: 240, type: "meal", tags: ["고단백"], ing: ["계란", "애호박", "당근"], stages: ["회복기", "장기 관리기", "수술 전"], good: ["덤핑 증후군", "식욕 부진"] },
  { name: "시금치 두부 된장국과 진밥", kcal: 280, type: "meal", tags: ["고단백", "철분보충"], ing: ["두부", "시금치", "된장", "쌀"], stages: ["회복기", "장기 관리기", "수술 전"], good: ["덤핑 증후군"] },
  { name: "소고기 미역국과 진밥", kcal: 330, type: "meal", tags: ["고단백", "철분보충"], ing: ["소고기", "미역", "쌀"], stages: ["회복기", "장기 관리기", "수술 전"], good: ["체중 감소", "식욕 부진"] },
  { name: "소고기 무국과 진밥", kcal: 300, type: "meal", tags: ["고단백", "철분보충"], ing: ["소고기", "무", "쌀"], stages: ["회복기", "장기 관리기", "수술 전"], good: ["체중 감소"] },
  { name: "닭죽과 나물 무침", kcal: 310, type: "meal", tags: ["고단백", "철분보충"], ing: ["쌀", "닭고기", "시금치"], stages: ["회복기", "장기 관리기", "수술 전"], good: ["식욕 부진", "소화 불량"] },
  { name: "두부 닭고기 완자탕과 진밥", kcal: 300, type: "meal", tags: ["고단백", "소화용이"], ing: ["두부", "닭고기", "쌀"], stages: ["회복기", "장기 관리기"], good: ["식욕 부진", "소화 불량"] },
  { name: "도미 살 미소국과 진밥", kcal: 290, type: "meal", tags: ["고단백", "저지방"], ing: ["도미", "두부", "쌀"], stages: ["회복기", "장기 관리기", "수술 전"], good: ["덤핑 증후군"] },
  { name: "닭가슴살 채소 수프", kcal: 240, type: "meal", tags: ["고단백", "저지방", "소화용이"], ing: ["닭가슴살", "당근", "애호박"], stages: ["회복기", "장기 관리기"], good: ["식욕 부진"] },
  { name: "감자 당근 닭고기 스튜", kcal: 300, type: "meal", tags: ["고단백", "에너지보충", "소화용이"], ing: ["감자", "당근", "닭고기"], stages: ["회복기", "장기 관리기", "수술 전"], good: ["체중 감소", "식욕 부진"] },
  { name: "연두부 김국과 진밥", kcal: 250, type: "meal", tags: ["고단백", "소화용이"], ing: ["연두부", "김", "쌀"], stages: ["회복기", "장기 관리기"], good: ["소화 불량"] },
  { name: "닭곰탕과 진밥", kcal: 320, type: "meal", tags: ["고단백", "에너지보충"], ing: ["닭고기", "쌀"], stages: ["회복기", "장기 관리기", "수술 전"], good: ["체중 감소", "식욕 부진"] },
  { name: "닭가슴살 야채볶음과 잡곡밥", kcal: 320, type: "meal", tags: ["고단백", "저지방"], ing: ["닭가슴살", "브로콜리", "당근", "잡곡밥"], stages: ["장기 관리기", "수술 전"], good: ["체중 감소", "덤핑 증후군"] },
  { name: "연어구이와 진밥", kcal: 350, type: "meal", tags: ["고단백", "에너지보충"], ing: ["연어", "레몬", "쌀"], stages: ["장기 관리기", "수술 전"], good: ["체중 감소", "식욕 부진"] },
  { name: "두부 스테이크와 채소", kcal: 300, type: "meal", tags: ["고단백", "저지방"], ing: ["두부", "양파", "파프리카"], stages: ["장기 관리기", "수술 전"], good: ["덤핑 증후군"] },
  { name: "고등어 무조림과 진밥", kcal: 340, type: "meal", tags: ["고단백", "에너지보충"], ing: ["고등어", "무", "간장", "쌀"], stages: ["장기 관리기", "수술 전"], good: ["체중 감소"] },
  { name: "소고기 안심 채소죽", kcal: 300, type: "meal", tags: ["고단백", "철분보충", "에너지보충"], ing: ["쌀", "소고기 안심", "애호박"], stages: ["회복기", "장기 관리기", "수술 전"], good: ["체중 감소", "식욕 부진"] },
  { name: "닭다리살 채소조림과 잡곡밥", kcal: 330, type: "meal", tags: ["고단백"], ing: ["닭다리살", "당근", "감자", "잡곡밥"], stages: ["장기 관리기", "수술 전"], good: ["체중 감소"] },
  { name: "두부 버섯 덮밥", kcal: 300, type: "meal", tags: ["고단백", "저지방"], ing: ["두부", "버섯", "쌀"], stages: ["장기 관리기", "수술 전"], good: ["덤핑 증후군"] },
  { name: "흰살생선 토마토 스튜", kcal: 290, type: "meal", tags: ["고단백", "저지방", "항산화"], ing: ["대구살", "토마토", "양파"], stages: ["장기 관리기", "수술 전"], good: ["덤핑 증후군"] },
  { name: "시금치 달걀국과 진밥", kcal: 260, type: "meal", tags: ["고단백", "철분보충"], ing: ["시금치", "계란", "쌀"], stages: ["회복기", "장기 관리기", "수술 전"], good: ["덤핑 증후군"] },
  { name: "닭가슴살 두부 샐러드", kcal: 280, type: "meal", tags: ["고단백", "저지방"], ing: ["닭가슴살", "두부", "샐러드 채소"], stages: ["장기 관리기", "수술 전"], good: ["덤핑 증후군", "체중 감소"] },
  { name: "소고기 브로콜리 볶음과 잡곡밥", kcal: 330, type: "meal", tags: ["고단백", "철분보충"], ing: ["소고기", "브로콜리", "잡곡밥"], stages: ["장기 관리기", "수술 전"], good: ["체중 감소"] },
  { name: "가자미 구이와 나물과 진밥", kcal: 300, type: "meal", tags: ["고단백", "저지방"], ing: ["가자미", "나물", "쌀"], stages: ["장기 관리기", "수술 전"], good: ["덤핑 증후군"] },
  { name: "두유 채소 리조또", kcal: 300, type: "meal", tags: ["고단백", "에너지보충"], ing: ["두유", "쌀", "당근", "양파"], stages: ["장기 관리기", "수술 전"], good: ["체중 감소"] },
  { name: "갈비탕과 진밥", kcal: 340, type: "meal", tags: ["고단백", "에너지보충", "철분보충"], ing: ["갈비", "무", "쌀"], stages: ["장기 관리기", "수술 전"], good: ["체중 감소", "식욕 부진"] },
  { name: "무가당 요거트", kcal: 90, type: "snack", tags: ["칼슘보충", "고단백"], ing: ["플레인 요거트"], stages: ["수술 후 초기", "회복기", "장기 관리기", "수술 전"], good: ["구역·구토", "소화 불량"] },
  { name: "삶은 계란", kcal: 80, type: "snack", tags: ["고단백"], ing: ["계란"], stages: ["수술 후 초기", "회복기", "장기 관리기", "수술 전"], good: ["덤핑 증후군"] },
  { name: "삶은 메추리알", kcal: 70, type: "snack", tags: ["고단백"], ing: ["메추리알"], stages: ["수술 후 초기", "회복기", "장기 관리기", "수술 전"], good: ["덤핑 증후군"] },
  { name: "무가당 두유", kcal: 100, type: "snack", tags: ["고단백", "칼슘보충"], ing: ["무가당 두유"], stages: ["회복기", "장기 관리기", "수술 전"], good: ["덤핑 증후군", "체중 감소"] },
  { name: "연두부", kcal: 70, type: "snack", tags: ["고단백", "소화용이"], ing: ["연두부"], stages: ["수술 후 초기", "회복기", "장기 관리기", "수술 전"], good: ["소화 불량", "구역·구토"] },
  { name: "두부 푸딩", kcal: 90, type: "snack", tags: ["고단백", "소화용이"], ing: ["두부", "푸딩"], stages: ["수술 후 초기", "회복기", "장기 관리기", "수술 전"], good: ["덤핑 증후군", "소화 불량"] },
  { name: "치즈 한 조각", kcal: 80, type: "snack", tags: ["칼슘보충", "고단백"], ing: ["치즈"], stages: ["회복기", "장기 관리기", "수술 전"], good: ["체중 감소", "덤핑 증후군"] },
  { name: "코티지 치즈", kcal: 90, type: "snack", tags: ["고단백", "칼슘보충"], ing: ["코티지 치즈"], stages: ["회복기", "장기 관리기", "수술 전"], good: ["덤핑 증후군", "체중 감소"] },
  { name: "잣죽 한 컵", kcal: 150, type: "snack", tags: ["에너지보충", "소화용이"], ing: ["잣", "쌀"], stages: ["수술 후 초기", "회복기", "장기 관리기"], good: ["체중 감소", "식욕 부진"] },
  { name: "사과 퓨레", kcal: 80, type: "snack", tags: ["비타민C", "소화용이"], ing: ["사과"], stages: ["수술 후 초기", "회복기", "장기 관리기", "수술 전"], good: ["구역·구토", "소화 불량"] },
  { name: "배 갈은 것", kcal: 70, type: "snack", tags: ["소화용이", "비타민C"], ing: ["배"], stages: ["수술 후 초기", "회복기", "장기 관리기", "수술 전"], good: ["구역·구토", "소화 불량"] },
  { name: "귤 한 개", kcal: 60, type: "snack", tags: ["비타민C"], ing: ["귤"], stages: ["회복기", "장기 관리기", "수술 전"], good: ["구역·구토"] },
  { name: "찐 고구마", kcal: 130, type: "snack", tags: ["에너지보충"], ing: ["고구마"], stages: ["회복기", "장기 관리기", "수술 전"], avoid: ["덤핑 증후군"], good: ["체중 감소"] },
  { name: "바나나", kcal: 90, type: "snack", tags: ["에너지보충"], ing: ["바나나"], stages: ["회복기", "장기 관리기", "수술 전"], avoid: ["덤핑 증후군"], good: ["식욕 부진"] },
  { name: "바나나 두유 스무디", kcal: 160, type: "snack", tags: ["고단백", "에너지보충"], ing: ["바나나", "두유"], stages: ["회복기", "장기 관리기", "수술 전"], avoid: ["덤핑 증후군"], good: ["체중 감소"] },
  { name: "환자용 영양음료", kcal: 120, type: "snack", tags: ["고단백", "에너지보충"], ing: ["환자용 영양음료"], stages: ["수술 후 초기", "회복기", "장기 관리기", "수술 전"], good: ["체중 감소", "식욕 부진"] },
  { name: "단백질 푸딩", kcal: 110, type: "snack", tags: ["고단백", "소화용이"], ing: ["단백질 푸딩"], stages: ["회복기", "장기 관리기", "수술 전"], good: ["체중 감소", "구역·구토"] },
  { name: "두유 푸딩", kcal: 100, type: "snack", tags: ["고단백", "칼슘보충"], ing: ["두유", "푸딩"], stages: ["회복기", "장기 관리기", "수술 전"], good: ["덤핑 증후군"] },
  { name: "으깬 단호박 한 컵", kcal: 120, type: "snack", tags: ["소화용이", "항산화"], ing: ["단호박"], stages: ["수술 후 초기", "회복기", "장기 관리기"], avoid: ["덤핑 증후군"], good: ["소화 불량"] },
  { name: "호박죽 한 컵", kcal: 130, type: "snack", tags: ["소화용이", "항산화"], ing: ["단호박", "쌀"], stages: ["수술 후 초기", "회복기", "장기 관리기"], avoid: ["덤핑 증후군"], good: ["소화 불량"] },
  { name: "오트밀 죽", kcal: 140, type: "snack", tags: ["소화용이", "에너지보충"], ing: ["오트밀", "우유 약간"], stages: ["회복기", "장기 관리기", "수술 전"], good: ["소화 불량"] },
  { name: "카스텔라 한 조각", kcal: 130, type: "snack", tags: ["에너지보충"], ing: ["카스텔라"], stages: ["장기 관리기", "수술 전"], avoid: ["덤핑 증후군"], good: ["식욕 부진"] },
  { name: "견과 소량", kcal: 110, type: "snack", tags: ["에너지보충", "고단백"], ing: ["아몬드", "호두"], stages: ["장기 관리기", "수술 전"], good: ["체중 감소"] },
  { name: "감자 수프 한 컵", kcal: 130, type: "snack", tags: ["소화용이", "에너지보충"], ing: ["감자", "우유 약간"], stages: ["수술 후 초기", "회복기", "장기 관리기"], good: ["식욕 부진"] },
  { name: "흰살생선 어묵", kcal: 90, type: "snack", tags: ["고단백", "저지방"], ing: ["어묵"], stages: ["회복기", "장기 관리기", "수술 전"], good: ["덤핑 증후군"] },
];

const SUMMARY = {
  "수술 전": "수술 전 체력을 기르도록 단백질과 열량을 충분히 채우는 식단입니다.",
  "수술 후 초기": "수술 후 초기에는 위에 부담이 적은 부드럽고 소화가 잘 되는 음식 위주로 구성했습니다.",
  "회복기": "회복기에 맞춰 소화가 쉬우면서 단백질을 보충할 수 있는 식단입니다.",
  "장기 관리기": "장기 관리기에 맞춘 균형 잡힌 식단으로 다양한 영양소를 골고루 채웁니다.",
};
const SYMPTOM_TIP = {
  "덤핑 증후군": "단 음식과 국물은 줄이고, 식후 20~30분 비스듬히 기대어 쉬세요.",
  "소화 불량": "기름지고 질긴 음식은 피하고 부드럽게 조리해 드세요.",
  "식욕 부진": "조금씩 자주, 열량이 높은 음식을 우선 드세요.",
  "구역·구토": "차갑거나 미지근한 담백한 음식이 도움이 됩니다.",
  "체중 감소": "단백질과 열량이 높은 음식을 평소보다 자주 챙기세요.",
};

const MAIN_SLOTS = {
  3: ["아침", "점심", "저녁"],
  4: ["아침", "점심", "저녁", "늦은 저녁"],
  5: ["아침", "오전 식사", "점심", "저녁", "늦은 저녁"],
  6: ["아침", "오전 식사", "점심", "오후 식사", "저녁", "늦은 저녁"],
};
const SNACK_SLOTS = { 0: [], 1: ["오후 간식"], 2: ["오전 간식", "오후 간식"], 3: ["오전 간식", "오후 간식", "저녁 간식"] };
const SLOT_RANK = { "아침": 1, "오전 간식": 2, "오전 식사": 3, "점심": 4, "오후 간식": 5, "오후 식사": 6, "저녁": 7, "저녁 간식": 8, "늦은 저녁": 9 };

function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
function shuffle(arr, r) { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

function getPools(f) {
  const terms = (f.allergies || "").split(/[,\s]+/).map(t => t.trim()).filter(Boolean);
  const okAllergy = (x) => !terms.some(t => x.name.includes(t) || x.ing.some(i => i.includes(t)));
  const okStage = (x) => x.stages.includes(f.stage);
  const okSymptom = (x) => !(x.avoid && x.avoid.some(sym => f.symptoms.includes(sym)));
  const pass = (x) => okStage(x) && okAllergy(x) && okSymptom(x);
  return { mealPool: FOODS.filter(x => x.type === "meal" && pass(x)), snackPool: FOODS.filter(x => x.type === "snack" && pass(x)) };
}

export default function GastricDietApp() {
  const [view, setView] = useState("loading");
  const [form, setForm] = useState({ stage: "", symptoms: [], mealCount: "", snackCount: "1회", allergies: "" });
  const [result, setResult] = useState(null);
  const [activeDay, setActiveDay] = useState(0);
  const [variation, setVariation] = useState(0);
  const [cart, setCart] = useState([]);
  const [addedMeals, setAddedMeals] = useState([]);
  const [themeIdx, setThemeIdx] = useState(0);
  const [showTheme, setShowTheme] = useState(false);
  const [fridgeInput, setFridgeInput] = useState("");
  const [fridgeIngredients, setFridgeIngredients] = useState([]);
  const [fridgeResults, setFridgeResults] = useState(null);
  const [addedFridgeNames, setAddedFridgeNames] = useState([]);

  useEffect(() => {
    (async () => {
      try {
        const st = await storage.get("dietTheme");
        if (st) { const i = THEMES.findIndex(t => t.key === st.value); if (i >= 0) setThemeIdx(i); }
      } catch (e) {}
      try {
        const saved = await storage.get("dietForm");
        const sc = await storage.get("dietCart");
        if (sc) setCart(JSON.parse(sc.value));
        if (saved) { const f = JSON.parse(saved.value); setForm(f); buildDiet(f, 0); return; }
      } catch (e) {}
      setView("form");
    })();
  }, []);

  const pickTheme = async (i) => { setThemeIdx(i); setShowTheme(false); try { await storage.set("dietTheme", THEMES[i].key); } catch (e) {} };
  const saveCart = async (n) => { setCart(n); try { await storage.set("dietCart", JSON.stringify(n)); } catch (e) {} };
  const toggleSymptom = (x) => setForm(f => ({ ...f, symptoms: f.symptoms.includes(x) ? f.symptoms.filter(y => y !== x) : [...f.symptoms, x] }));

  const buildDiet = (f, varNum) => {
    setAddedMeals([]); setActiveDay(0);
    const { mealPool, snackPool } = getPools(f);
    const mealN = parseInt(f.mealCount) || 3;
    const snackN = parseInt(f.snackCount) || 0;
    const mainSlots = MAIN_SLOTS[mealN] || MAIN_SLOTS[3];
    const snackSlots = SNACK_SLOTS[snackN] || [];
    // 선택한 증상에 잘 맞는 음식일수록 더 자주 뽑히도록 가중치 부여
    const weightOf = (food) => 1 + (food.good ? food.good.filter(g => f.symptoms.includes(g)).length * 4 : 0);
    // 3일 전체에 걸쳐 중복 없이(풀이 부족할 때만 재사용) 순서대로 뽑기
    const pickSequence = (pool, n, seed) => {
      if (pool.length === 0) return [];
      const r = rng(seed);
      const out = [];
      let avail = pool.slice();
      for (let i = 0; i < n; i++) {
        if (avail.length === 0) avail = pool.slice(); // 풀 소진 시에만 재사용 (반복은 최대한 멀리 떨어짐)
        const total = avail.reduce((a, b) => a + weightOf(b), 0);
        let roll = r() * total, idx = 0;
        for (; idx < avail.length; idx++) { roll -= weightOf(avail[idx]); if (roll <= 0) break; }
        if (idx >= avail.length) idx = avail.length - 1;
        out.push(avail[idx]);
        avail.splice(idx, 1);
      }
      return out;
    };
    const mealSeq = pickSequence(mealPool, mainSlots.length * 3, (varNum + 1) * 7919);
    const snackSeq = pickSequence(snackPool, snackSlots.length * 3, (varNum + 1) * 104729 + 13);
    const days = [];
    for (let d = 0; d < 3; d++) {
      const dayMeals = mealSeq.slice(d * mainSlots.length, (d + 1) * mainSlots.length);
      const daySnacks = snackSeq.slice(d * snackSlots.length, (d + 1) * snackSlots.length);
      const items = [];
      mainSlots.forEach((slot, i) => dayMeals[i] && items.push({ time: slot, type: "meal", menu: dayMeals[i].name, kcal: dayMeals[i].kcal, tags: dayMeals[i].tags, ingredients: dayMeals[i].ing }));
      snackSlots.forEach((slot, i) => daySnacks[i] && items.push({ time: slot, type: "snack", menu: daySnacks[i].name, kcal: daySnacks[i].kcal, tags: daySnacks[i].tags, ingredients: daySnacks[i].ing }));
      items.sort((a, b) => (SLOT_RANK[a.time] || 99) - (SLOT_RANK[b.time] || 99));
      days.push({ day: `${d + 1}일차`, meals: items });
    }
    const keyPoints = [
      "한 번에 많이 드시지 말고, 천천히 30번 이상 꼭꼭 씹어 드세요.",
      "식사 중 물을 많이 마시면 부담이 되니 식사 사이에 나눠 드세요.",
    ];
    f.symptoms.forEach(sym => { if (SYMPTOM_TIP[sym] && keyPoints.length < 3) keyPoints.push(SYMPTOM_TIP[sym]); });
    if (keyPoints.length < 3) keyPoints.push(`하루 ${f.mealCount} 식사에 간식 ${f.snackCount}를 더해 소량씩 자주 드세요.`);
    if (mealPool.length === 0) setResult({ error: "조건에 맞는 식단이 없습니다.", detail: "기피 음식을 줄이거나 치료 단계를 다시 선택해 보세요." });
    else setResult({ summary: SUMMARY[f.stage] || "맞춤 식단입니다.", keyPoints, days });
    setView("result");
  };

  const submitForm = async () => { try { await storage.set("dietForm", JSON.stringify(form)); } catch (e) {} buildDiet(form, 0); };
  const reroll = () => { const v = variation + 1; setVariation(v); buildDiet(form, v); };

  const mealKey = (m) => `${activeDay}-${m.time}-${m.menu}`;
  const swapMeal = (dayIdx, mealIdx) => {
    setResult(prev => {
      if (!prev || !prev.days) return prev;
      const days = prev.days.map(d => ({ ...d, meals: [...d.meals] }));
      const item = days[dayIdx].meals[mealIdx];
      const pools = getPools(form);
      const pool = item.type === "snack" ? pools.snackPool : pools.mealPool;
      const usedAll = new Set(days.flatMap(d => d.meals.map(m => m.menu))); // 3일 전체에서 사용 중인 메뉴
      let cand = pool.filter(x => !usedAll.has(x.name));
      if (cand.length === 0) cand = pool.filter(x => x.name !== item.menu); // 풀이 부족하면 현재 메뉴만 제외
      if (cand.length === 0) return prev;
      const p = cand[Math.floor(Math.random() * cand.length)];
      days[dayIdx].meals[mealIdx] = { time: item.time, type: item.type, menu: p.name, kcal: p.kcal, tags: p.tags, ingredients: p.ing };
      return { ...prev, days };
    });
  };

  const addMealToCart = (meal) => {
    const key = mealKey(meal);
    if (addedMeals.includes(key)) return;
    setAddedMeals([...addedMeals, key]);
    const existing = new Set(cart.map(c => c.name));
    const add = (meal.ingredients || []).filter(n => !existing.has(n)).map(n => ({ name: n, checked: false }));
    saveCart([...cart, ...add]);
  };
  const toggleCartItem = (i) => { const n = [...cart]; n[i].checked = !n[i].checked; saveCart(n); };
  const removeCartItem = (i) => saveCart(cart.filter((_, idx) => idx !== i));
  const clearCart = () => saveCart([]);

  // ── 냉장고털기 로직 ──
  const addFridgeIngredient = () => {
    const raw = fridgeInput.trim();
    if (!raw) return;
    // 콤마로 한 번에 여러 재료 입력 지원
    const newItems = raw.split(/[,，]+/)
      .map(v => v.trim()).filter(v => v && !fridgeIngredients.includes(v));
    if (newItems.length === 0) { setFridgeInput(""); return; }
    setFridgeIngredients(prev => [...prev, ...newItems]);
    setFridgeInput("");
    setFridgeResults(null);
  };
  const removeFridgeIngredient = (ing) => {
    setFridgeIngredients(prev => prev.filter(i => i !== ing));
    setFridgeResults(null);
  };
  const clearFridgeIngredients = () => { setFridgeIngredients([]); setFridgeResults(null); };

  const searchFridge = () => {
    if (fridgeIngredients.length === 0) return;
    const allergyTerms = (form.allergies || "").split(/[,\s]+/).map(t => t.trim()).filter(Boolean);
    const okAllergy = (x) => !allergyTerms.some(t => x.name.includes(t) || x.ing.some(i => i.includes(t)));
    const have = fridgeIngredients.map(i => i.toLowerCase().trim());

    const results = FOODS
      .filter(okAllergy)
      .map(food => {
        const matchedIng = food.ing.filter(ing => have.some(h => ing.includes(h) || h.includes(ing)));
        const missingIng = food.ing.filter(ing => !have.some(h => ing.includes(h) || h.includes(ing)));
        return { ...food, matchedCount: matchedIng.length, missingIng, matchRatio: matchedIng.length / food.ing.length };
      })
      .filter(r => r.matchedCount > 0)
      .sort((a, b) => b.matchRatio !== a.matchRatio ? b.matchRatio - a.matchRatio : b.matchedCount - a.matchedCount);

    setFridgeResults(results);
  };

  const addFridgeMealToCart = (food) => {
    if (addedFridgeNames.includes(food.name)) return;
    setAddedFridgeNames(prev => [...prev, food.name]);
    const existing = new Set(cart.map(c => c.name));
    const add = (food.ing || []).filter(n => !existing.has(n)).map(n => ({ name: n, checked: false }));
    saveCart([...cart, ...add]);
  };

  const isValid = form.stage && form.mealCount;
  const T = THEMES[themeIdx];
  const C = { green: T.primary, greenD: T.dark, greenL: T.light, text: T.text, sub: T.sub, border: T.border, bg: T.bg, card: T.cardBg, headerBg: T.headerBg, added: T.added };

  const s = {
    root: { minHeight: "100vh", background: C.bg, fontFamily: "'Noto Sans KR', sans-serif", color: C.text, paddingBottom: 90 },
    header: { background: C.headerBg, color: "#fff", padding: "16px 20px", display: "flex", alignItems: "center", gap: 10, position: "sticky", top: 0, zIndex: 50 },
    brand: { fontFamily: "'Playfair Display', serif", fontSize: 27, fontWeight: 700, letterSpacing: "0.5px", lineHeight: 1 },
    brandSub: { fontSize: 12, fontWeight: 400, opacity: 0.85, letterSpacing: "1px", marginTop: 4 },
    iconBtn: { width: 44, height: 44, borderRadius: 12, background: "rgba(255,255,255,0.16)", border: "2px solid rgba(255,255,255,0.45)", color: "#fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 },
    editBtn: { background: "rgba(255,255,255,0.18)", color: "#fff", border: "2px solid rgba(255,255,255,0.45)", borderRadius: 12, padding: "10px 14px", fontSize: 15, fontWeight: 700, cursor: "pointer", flexShrink: 0 },
    themePanel: { position: "absolute", top: 70, right: 16, background: C.card, borderRadius: 16, padding: 12, boxShadow: "0 8px 28px rgba(0,0,0,0.28)", zIndex: 80, minWidth: 160 },
    themeRow: (a) => ({ display: "flex", alignItems: "center", gap: 12, padding: "10px 12px", borderRadius: 10, cursor: "pointer", background: a ? C.greenL : "transparent" }),
    themeDot: (col) => ({ width: 24, height: 24, borderRadius: "50%", background: col, border: "2px solid rgba(128,128,128,0.25)", flexShrink: 0 }),
    container: { maxWidth: 620, margin: "0 auto", padding: 20 },
    card: { background: C.card, borderRadius: 18, padding: 22, marginBottom: 16, border: `2px solid ${C.border}` },
    label: { fontSize: 20, fontWeight: 800, color: C.green, marginBottom: 16 },
    grid: (cols) => ({ display: "grid", gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: 10 }),
    chip: (a, col) => ({
      padding: "14px 8px", borderRadius: 14, fontSize: 18, fontWeight: 700, cursor: "pointer", textAlign: "center",
      border: `2.5px solid ${a ? (col || C.green) : C.border}`, background: a ? (col || C.green) : C.card,
      color: a ? "#fff" : C.sub, minHeight: 54, display: "flex", alignItems: "center", justifyContent: "center",
    }),
    textarea: { width: "100%", border: `2.5px solid ${C.border}`, borderRadius: 12, padding: 16, fontSize: 18, fontFamily: "inherit", boxSizing: "border-box", outline: "none", resize: "vertical", background: C.card, color: C.text },
    bigBtn: { width: "100%", padding: 22, background: C.green, color: "#fff", border: "none", borderRadius: 16, fontSize: 22, fontWeight: 800, cursor: "pointer", boxShadow: `0 4px 16px ${C.green}59` },
    summary: { background: C.green, color: "#fff", borderRadius: 18, padding: 24 },
    summaryTxt: { fontSize: 20, fontWeight: 700, lineHeight: 1.6, marginBottom: 14 },
    keyPt: { fontSize: 16, opacity: 0.95, marginBottom: 8, display: "flex", gap: 8, lineHeight: 1.5 },
    dayTabs: { display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 16 },
    dayTab: (a) => ({ padding: "16px 0", borderRadius: 14, fontSize: 19, fontWeight: 800, cursor: "pointer", textAlign: "center", border: `2.5px solid ${a ? C.green : C.border}`, background: a ? C.green : C.card, color: a ? "#fff" : C.sub }),
    meal: { background: C.card, borderRadius: 18, padding: 20, marginBottom: 14, border: `2px solid ${C.border}` },
    mealTop: { display: "flex", alignItems: "center", gap: 14, marginBottom: 12 },
    iconWrap: { width: 48, height: 48, borderRadius: 14, background: C.greenL, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 },
    mealTime: { fontSize: 15, fontWeight: 700, color: C.green },
    mealMenu: { fontSize: 22, fontWeight: 800, lineHeight: 1.3, wordBreak: "keep-all", color: C.text },
    kcalBadge: { marginLeft: "auto", textAlign: "center", background: C.greenL, borderRadius: 12, padding: "8px 12px", fontSize: 20, fontWeight: 800, color: C.green, whiteSpace: "nowrap" },
    tagRow: { display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 14 },
    tag: (c) => ({ padding: "6px 14px", borderRadius: 20, fontSize: 15, fontWeight: 700, background: `${c}26`, color: c, border: `1.5px solid ${c}66` }),
    btnRow: { display: "flex", gap: 10 },
    addBtn: (added) => ({ flex: 9, padding: 14, borderRadius: 12, fontSize: 17, fontWeight: 800, cursor: added ? "default" : "pointer", border: `2.5px solid ${added ? C.border : C.green}`, background: added ? C.added : C.card, color: added ? C.sub : C.green, display: "flex", alignItems: "center", justifyContent: "center", gap: 7 }),
    swapBtn: { flex: 1, minWidth: 0, padding: 14, borderRadius: 12, cursor: "pointer", border: `2.5px solid #e65100`, background: C.card, color: "#e65100", display: "flex", alignItems: "center", justifyContent: "center" },
    diceBtn: { width: "100%", padding: 18, marginTop: 8, background: C.card, color: C.green, border: `3px solid ${C.green}`, borderRadius: 16, fontSize: 19, fontWeight: 800, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 10 },
    bottomNav: { position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)", maxWidth: 620, width: "100%", background: C.card, borderTop: `2px solid ${C.border}`, display: "flex", zIndex: 60, paddingBottom: 8 },
    navItem: (a) => ({ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 3, padding: "10px 0", cursor: "pointer", color: a ? C.green : C.sub, background: "none", border: "none", fontSize: 11, fontWeight: a ? 800 : 500, fontFamily: "inherit" }),
    shopItem: (c) => ({ display: "flex", alignItems: "center", gap: 16, background: C.card, borderRadius: 14, padding: 18, marginBottom: 12, border: `2px solid ${C.border}`, opacity: c ? 0.55 : 1 }),
    checkbox: (c) => ({ width: 36, height: 36, borderRadius: 10, border: `3px solid ${c ? C.green : C.sub}`, background: c ? C.green : C.card, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", cursor: "pointer", flexShrink: 0 }),
    shopName: (c) => ({ fontSize: 20, fontWeight: 700, flex: 1, textDecoration: c ? "line-through" : "none", color: c ? C.sub : C.text }),
    delX: { background: "none", border: "none", fontSize: 26, color: "#c62828", cursor: "pointer", padding: "0 6px" },
    spinner: { width: 56, height: 56, border: `5px solid ${C.greenL}`, borderTop: `5px solid ${C.green}`, borderRadius: "50%", margin: "60px auto 20px", animation: "spin 1s linear infinite" },
    disc: { background: "#fff8e6", borderRadius: 12, padding: 16, paddingLeft: 14, fontSize: 14, color: "#8a6d1a", borderLeft: "4px solid #ffc107", marginTop: 18, lineHeight: 1.6, display: "flex", gap: 10, alignItems: "flex-start" },
  };

  return (
    <div style={s.root}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700;800&family=Noto+Sans+KR:wght@400;500;700;800;900&display=swap');
        @keyframes spin{to{transform:rotate(360deg)}}
        @keyframes fade{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
        .fade{animation:fade .35s ease both}
        button:active{transform:scale(0.97)}`}</style>

      <div style={s.header}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
            <RibbonLogo />
            <div style={s.brand}>Reborn Meal</div>
          </div>
          <div style={s.brandSub}>선물같은 하루, 행복한 끼니</div>
        </div>
        <button style={s.iconBtn} onClick={() => setShowTheme(v => !v)} aria-label="테마"><Icon name="palette" size={22} /></button>
        {(view === "result" || view === "fridge" || view === "shopping") &&
          <button style={s.editBtn} onClick={() => setView("form")}>정보 수정</button>}
      </div>

      {showTheme && (
        <>
          <div onClick={() => setShowTheme(false)} style={{ position: "fixed", inset: 0, zIndex: 70 }} />
          <div style={s.themePanel}>
            <div style={{ fontSize: 13, fontWeight: 700, color: C.sub, marginBottom: 4, paddingLeft: 4 }}>테마 색상</div>
            {THEMES.map((t, i) => (
              <div key={t.key} style={s.themeRow(i === themeIdx)} onClick={() => pickTheme(i)}>
                <div style={s.themeDot(t.primary)} />
                <span style={{ fontSize: 16, fontWeight: 700, color: C.text }}>{t.name}</span>
                {i === themeIdx && <span style={{ marginLeft: "auto", color: t.primary, display: "flex" }}><Icon name="check" size={18} /></span>}
              </div>
            ))}
          </div>
        </>
      )}

      <div style={s.container}>
        {view === "loading" && <div style={s.spinner} />}

        {view === "form" && (
          <div className="fade">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 6 }}>
              <div>
                <div style={{ fontSize: 26, fontWeight: 900, color: C.green }}>정보 입력</div>
                <div style={{ fontSize: 17, color: C.sub, marginBottom: 22 }}>한 번만 입력하면 저장됩니다</div>
              </div>
              <button style={{ display: "flex", alignItems: "center", gap: 6, background: "none", border: `2px solid ${C.border}`, borderRadius: 12, padding: "8px 14px", color: C.sub, fontSize: 14, fontWeight: 700, cursor: "pointer", marginTop: 4, fontFamily: "inherit" }}
                onClick={() => setView("fridge")}>
                <Icon name="fridge" size={16} /> 냉장고털기
              </button>
            </div>

            <div style={s.card}>
              <div style={s.label}>치료 단계</div>
              <div style={s.grid(2)}>
                {STAGES.map(x => <div key={x} style={s.chip(form.stage === x)} onClick={() => setForm(f => ({ ...f, stage: x }))}>{x}</div>)}
              </div>
            </div>
            <div style={s.card}>
              <div style={s.label}>현재 증상 <span style={{ fontSize: 14, color: C.sub, fontWeight: 400 }}>(여러 개 선택 가능)</span></div>
              <div style={s.grid(2)}>
                {SYMPTOMS.map(x => <div key={x} style={s.chip(form.symptoms.includes(x), "#c62828")} onClick={() => toggleSymptom(x)}>{x}</div>)}
              </div>
            </div>
            <div style={s.card}>
              <div style={s.label}>하루 정규 식사 횟수</div>
              <div style={s.grid(4)}>
                {MEAL_COUNTS.map(x => <div key={x} style={s.chip(form.mealCount === x, "#1565c0")} onClick={() => setForm(f => ({ ...f, mealCount: x }))}>{x}</div>)}
              </div>
            </div>
            <div style={s.card}>
              <div style={s.label}>하루 간식 횟수</div>
              <div style={s.grid(4)}>
                {SNACK_COUNTS.map(x => <div key={x} style={s.chip(form.snackCount === x, "#e65100")} onClick={() => setForm(f => ({ ...f, snackCount: x }))}>{x}</div>)}
              </div>
            </div>
            <div style={s.card}>
              <div style={s.label}>알레르기 · 못 드시는 음식</div>
              <textarea style={s.textarea} rows={2} placeholder="예: 우유, 갑각류 (없으면 비워두세요)"
                value={form.allergies} onChange={e => setForm(f => ({ ...f, allergies: e.target.value }))} />
            </div>

            <button style={{ ...s.bigBtn, opacity: isValid ? 1 : 0.5, cursor: isValid ? "pointer" : "not-allowed" }}
              disabled={!isValid} onClick={submitForm}>식단 추천 받기</button>
          </div>
        )}

        {view === "result" && (
          <div className="fade">
            {result?.error ? (
              <div style={{ textAlign: "center", padding: 30 }}>
                <div style={{ display: "flex", justifyContent: "center", marginBottom: 12 }}><Icon name="warning" size={48} /></div>
                <div style={{ fontSize: 20, fontWeight: 700, color: "#c62828", margin: "8px 0" }}>{result.error}</div>
                {result.detail && <div style={{ fontSize: 16, color: C.sub, marginBottom: 16 }}>{result.detail}</div>}
                <button style={s.bigBtn} onClick={() => setView("form")}>정보 다시 입력</button>
              </div>
            ) : result && (
              <>
                <div style={s.dayTabs}>
                  {result.days?.map((d, i) => <div key={i} style={s.dayTab(activeDay === i)} onClick={() => setActiveDay(i)}>{d.day}</div>)}
                </div>

                {result.days?.[activeDay]?.meals?.map((m, i) => {
                  const added = addedMeals.includes(mealKey(m));
                  return (
                    <div key={i} style={s.meal}>
                      <div style={s.mealTop}>
                        <div style={s.iconWrap}><Icon name={menuIcon(m.menu)} size={34} /></div>
                        <div style={{ minWidth: 0 }}>
                          <div style={s.mealTime}>{m.time}</div>
                          <div style={s.mealMenu}>{m.menu}</div>
                        </div>
                        <div style={s.kcalBadge}>{m.kcal}<div style={{ fontSize: 12, fontWeight: 600 }}>kcal</div></div>
                      </div>
                      <div style={s.tagRow}>
                        {m.tags?.map(t => <span key={t} style={s.tag(tagColors[t] || "#777")}>{t}</span>)}
                      </div>
                      <div style={s.btnRow}>
                        <button style={s.addBtn(added)} onClick={() => addMealToCart(m)} disabled={added}>
                          <Icon name={added ? "check" : "cart"} size={20} /> {added ? "담음" : "담기"}
                        </button>
                        <button style={s.swapBtn} onClick={() => swapMeal(activeDay, i)} aria-label="다른 메뉴">
                          <Icon name="shuffle" size={22} />
                        </button>
                      </div>
                    </div>
                  );
                })}

                <button style={s.diceBtn} onClick={reroll}><Icon name="shuffle" size={22} /> 다른 식단으로 다시 추천</button>

                <div style={{ ...s.summary, marginTop: 18 }}>
                  <div style={{ fontSize: 15, fontWeight: 800, opacity: 0.8, marginBottom: 10 }}>맞춤 식단 요약</div>
                  <div style={s.summaryTxt}>{result.summary}</div>
                  {result.keyPoints?.map((p, i) => <div key={i} style={s.keyPt}><span>✦</span><span>{p}</span></div>)}
                </div>

                <div style={s.disc}>
                  <span style={{ flexShrink: 0, display: "flex" }}><Icon name="warning" size={20} /></span>
                  <span>본 식단은 일반적인 참고용입니다. 실제 식이는 반드시 담당 의사·영양사와 상담하세요.</span>
                </div>
              </>
            )}
          </div>
        )}

        {view === "shopping" && (
          <div className="fade">
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
              <span style={{ color: C.green, display: "flex" }}><Icon name="cart" size={28} /></span>
              <div style={{ fontSize: 25, fontWeight: 900, color: C.green }}>장보기 목록</div>
              {cart.length > 0 && <button style={{ ...s.editBtn, color: "#c62828", border: "2px solid #c62828", marginLeft: "auto" }} onClick={clearCart}>전체 삭제</button>}
            </div>
            {cart.length === 0 ? (
              <div style={{ textAlign: "center", padding: 50, color: C.sub, fontSize: 18 }}>
                <div style={{ display: "flex", justifyContent: "center", marginBottom: 12, color: C.sub }}><Icon name="basket" size={50} /></div>
                담은 재료가 없습니다.<br />식단에서 "담기"를 눌러 보세요.
              </div>
            ) : (
              <>
                <div style={{ fontSize: 16, color: C.sub, marginBottom: 14 }}>장 본 재료는 체크하세요 ({cart.filter(c => c.checked).length}/{cart.length})</div>
                {cart.map((item, i) => (
                  <div key={i} style={s.shopItem(item.checked)}>
                    <div style={s.checkbox(item.checked)} onClick={() => toggleCartItem(i)}>{item.checked && <Icon name="check" size={20} />}</div>
                    <span style={s.shopName(item.checked)}>{item.name}</span>
                    <button style={s.delX} onClick={() => removeCartItem(i)}>×</button>
                  </div>
                ))}
              </>
            )}
          </div>
        )}
      </div>

        {view === "fridge" && (
          <div style={{ maxWidth: 620, margin: "0 auto", padding: 20, width: "100%", boxSizing: "border-box" }} className="fade">
            {/* 타이틀 */}
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
              <span style={{ color: C.green, display: "flex" }}><Icon name="fridge" size={28} /></span>
              <div style={{ fontSize: 25, fontWeight: 900, color: C.green }}>냉장고 털기</div>
            </div>
            <div style={{ fontSize: 16, color: C.sub, marginBottom: 20 }}>
              지금 갖고 있는 재료를 입력하면 만들 수 있는 메뉴를 찾아드려요
            </div>

            {/* 재료 입력 카드 */}
            <div style={{ background: C.card, borderRadius: 18, padding: 22, marginBottom: 16, border: `2px solid ${C.border}` }}>
              <div style={{ fontSize: 20, fontWeight: 800, color: C.green, marginBottom: 14 }}>보유 재료</div>
              <div style={{ display: "flex", gap: 10, marginBottom: 12, minWidth: 0 }}>
                <input
                  style={{ flex: 1, minWidth: 0, boxSizing: "border-box", border: `2.5px solid ${C.border}`, borderRadius: 12, padding: "14px 16px", fontSize: 17, fontFamily: "inherit", background: C.card, color: C.text, outline: "none" }}
                  type="text"
                  placeholder="예: 계란, 두부, 닭가슴살"
                  value={fridgeInput}
                  onChange={e => {
                    const val = e.target.value;
                    // 콤마 입력 시 즉시 태그 추가
                    if (val.endsWith(",") || val.endsWith("，")) {
                      const item = val.slice(0, -1).trim();
                      if (item && !fridgeIngredients.includes(item)) {
                        setFridgeIngredients(prev => [...prev, item]);
                        setFridgeResults(null);
                      }
                      setFridgeInput("");
                    } else {
                      setFridgeInput(val);
                    }
                  }}
                  onKeyDown={e => { if (e.key === "Enter") { e.preventDefault(); addFridgeIngredient(); } }}
                />
                <button
                  style={{ padding: "14px 20px", borderRadius: 12, fontSize: 16, fontWeight: 800, cursor: "pointer", border: `2.5px solid ${C.green}`, background: C.card, color: C.green, fontFamily: "inherit", flexShrink: 0 }}
                  onClick={addFridgeIngredient}
                >추가</button>
              </div>
              <div style={{ fontSize: 13, color: C.sub, marginBottom: 14 }}>
                Enter 또는 추가 버튼으로 입력 · 콤마(,)로 여러 재료 한 번에 입력 가능
              </div>

              {/* 재료 태그 */}
              {fridgeIngredients.length > 0 && (
                <div style={{ marginBottom: 16 }}>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 10 }}>
                    {fridgeIngredients.map(ing => (
                      <span key={ing} style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "8px 14px", borderRadius: 20, fontSize: 15, fontWeight: 700, background: C.greenL, color: C.green, border: `1.5px solid ${C.green}44` }}>
                        {ing}
                        <button style={{ background: "none", border: "none", color: C.green, cursor: "pointer", padding: 0, fontSize: 18, lineHeight: 1, display: "flex" }} onClick={() => removeFridgeIngredient(ing)}>×</button>
                      </span>
                    ))}
                  </div>
                  <button style={{ fontSize: 14, color: C.sub, background: "none", border: "none", cursor: "pointer", padding: 0, textDecoration: "underline", fontFamily: "inherit" }} onClick={clearFridgeIngredients}>전체 삭제</button>
                </div>
              )}

              <button
                style={{ width: "100%", padding: 20, background: C.green, color: "#fff", border: "none", borderRadius: 14, fontSize: 20, fontWeight: 800, cursor: fridgeIngredients.length > 0 ? "pointer" : "not-allowed", opacity: fridgeIngredients.length > 0 ? 1 : 0.45, fontFamily: "inherit" }}
                disabled={fridgeIngredients.length === 0}
                onClick={searchFridge}
              >
                재료로 메뉴 찾기
              </button>
            </div>

            {/* 검색 결과 */}
            {fridgeResults !== null && (
              fridgeResults.length === 0 ? (
                <div style={{ textAlign: "center", padding: "40px 0", color: C.sub }}>
                  <div style={{ fontSize: 38, marginBottom: 10 }}>🔍</div>
                  <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 6 }}>일치하는 메뉴가 없어요</div>
                  <div style={{ fontSize: 15 }}>재료를 더 추가하거나 다르게 입력해 보세요</div>
                </div>
              ) : (
                <>
                  <div style={{ fontSize: 16, color: C.sub, marginBottom: 14 }}>
                    <span style={{ fontWeight: 800, color: C.green }}>{fridgeResults.length}가지</span> 메뉴를 찾았어요 · 재료 보유율 순
                  </div>
                  {fridgeResults.map((food, i) => {
                    const ratio = food.matchRatio;
                    const matchColor = ratio === 1 ? "#2e7d32" : ratio >= 0.6 ? "#e65100" : "#78716c";
                    const alreadyAdded = addedFridgeNames.includes(food.name);
                    const stageMatch = form.stage && food.stages.includes(form.stage);
                    return (
                      <div key={i} style={{ background: C.card, borderRadius: 18, padding: 20, marginBottom: 14, border: `2px solid ${C.border}` }}>
                        {/* 상단 */}
                        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 10 }}>
                          <div style={{ width: 48, height: 48, borderRadius: 14, background: C.greenL, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                            <Icon name={menuIcon(food.name)} size={34} />
                          </div>
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div style={{ fontSize: 14, fontWeight: 700, color: matchColor, marginBottom: 2 }}>
                              재료 {food.matchedCount}/{food.total} 보유{ratio === 1 ? " · 전체 ✓" : ""}
                            </div>
                            <div style={{ fontSize: 22, fontWeight: 800, wordBreak: "keep-all", color: C.text }}>{food.name}</div>
                          </div>
                          <div style={{ textAlign: "center", background: C.greenL, borderRadius: 12, padding: "8px 12px", fontSize: 20, fontWeight: 800, color: C.green, whiteSpace: "nowrap" }}>
                            {food.kcal}<div style={{ fontSize: 12, fontWeight: 600 }}>kcal</div>
                          </div>
                        </div>

                        {/* 보유율 프로그레스 바 */}
                        <div style={{ height: 5, borderRadius: 3, background: C.border, overflow: "hidden", marginBottom: 12 }}>
                          <div style={{ height: "100%", width: `${Math.round(ratio * 100)}%`, background: matchColor, borderRadius: 3 }} />
                        </div>

                        {/* 없는 재료 */}
                        {food.missingIng.length > 0 && (
                          <div style={{ fontSize: 14, color: C.sub, marginBottom: 10 }}>
                            없는 재료: <span style={{ fontWeight: 600 }}>{food.missingIng.join(", ")}</span>
                          </div>
                        )}

                        {/* 영양 태그 */}
                        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 10 }}>
                          {food.tags?.map(t => <span key={t} style={{ padding: "5px 12px", borderRadius: 20, fontSize: 14, fontWeight: 700, background: `${tagColors[t] || "#777"}26`, color: tagColors[t] || "#777", border: `1.5px solid ${tagColors[t] || "#777"}55` }}>{t}</span>)}
                        </div>

                        {/* 치료단계 배지 */}
                        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 14 }}>
                          {food.stages.map(st => (
                            <span key={st} style={{ fontSize: 12, fontWeight: 600, padding: "4px 10px", borderRadius: 10, background: (form.stage === st) ? C.greenL : C.bg, color: (form.stage === st) ? C.green : C.sub, border: `1.5px solid ${(form.stage === st) ? C.green + "55" : C.border}` }}>{st}</span>
                          ))}
                          {!stageMatch && form.stage && (
                            <span style={{ fontSize: 12, fontWeight: 600, padding: "4px 10px", borderRadius: 10, background: "#fff3e0", color: "#e65100", border: "1.5px solid #ffcc8055" }}>현재 단계 외</span>
                          )}
                        </div>

                        {/* 장보기 담기 */}
                        <button
                          style={{ width: "100%", padding: 14, borderRadius: 12, fontSize: 17, fontWeight: 800, cursor: alreadyAdded ? "default" : "pointer", border: `2.5px solid ${alreadyAdded ? C.border : C.green}`, background: alreadyAdded ? C.added : C.card, color: alreadyAdded ? C.sub : C.green, display: "flex", alignItems: "center", justifyContent: "center", gap: 7, fontFamily: "inherit" }}
                          onClick={() => addFridgeMealToCart(food)}
                          disabled={alreadyAdded}
                        >
                          <Icon name={alreadyAdded ? "check" : "cart"} size={20} />
                          {alreadyAdded ? "담음" : "없는 재료 장보기에 담기"}
                        </button>
                      </div>
                    );
                  })}
                  <div style={{ background: "#fff8e6", borderRadius: 12, padding: 16, paddingLeft: 14, fontSize: 14, color: "#8a6d1a", borderLeft: "4px solid #ffc107", marginTop: 4, lineHeight: 1.6, display: "flex", gap: 10, alignItems: "flex-start" }}>
                    <span style={{ flexShrink: 0, display: "flex" }}><Icon name="warning" size={20} /></span>
                    <span>본 식단은 일반적인 참고용입니다. 실제 식이는 반드시 담당 의사·영양사와 상담하세요.</span>
                  </div>
                </>
              )
            )}
          </div>
        )}

      {/* ── 하단 탭 네비게이션 (식단·냉장고·장보기) ── */}
      {(view === "result" || view === "fridge" || view === "shopping") && (
        <div style={{ position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)", maxWidth: 620, width: "100%", background: C.card, borderTop: `2px solid ${C.border}`, display: "flex", zIndex: 60, paddingBottom: 8 }}>
          <button style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 3, padding: "10px 0", cursor: "pointer", color: view === "result" ? C.green : C.sub, background: "none", border: "none", fontSize: 11, fontWeight: view === "result" ? 800 : 500, fontFamily: "inherit", opacity: result && !result.error ? 1 : 0.4 }}
            onClick={() => { if (result && !result.error) setView("result"); else setView("form"); }}>
            <Icon name="plate" size={22} />
            <span>식단</span>
          </button>
          <button style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 3, padding: "10px 0", cursor: "pointer", color: view === "fridge" ? C.green : C.sub, background: "none", border: "none", fontSize: 11, fontWeight: view === "fridge" ? 800 : 500, fontFamily: "inherit" }}
            onClick={() => setView("fridge")}>
            <Icon name="fridge" size={22} />
            <span>냉장고털기</span>
          </button>
          <button style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 3, padding: "10px 0", cursor: "pointer", color: view === "shopping" ? C.green : C.sub, background: "none", border: "none", fontSize: 11, fontWeight: view === "shopping" ? 800 : 500, fontFamily: "inherit" }}
            onClick={() => setView("shopping")}>
            <span style={{ position: "relative", display: "flex" }}>
              <Icon name="cart" size={22} />
              {cart.length > 0 && (
                <span style={{ position: "absolute", top: -4, right: -8, background: "#c62828", color: "#fff", borderRadius: "50%", width: 16, height: 16, fontSize: 10, fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center" }}>{cart.length > 9 ? "9+" : cart.length}</span>
              )}
            </span>
            <span>장보기</span>
          </button>
        </div>
      )}
    </div>
  );
}
