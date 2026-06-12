// 브라우저 localStorage 기반 영속 저장소 어댑터.
// Claude 아티팩트의 window.storage 와 동일한 비동기 인터페이스를 제공하므로
// 컴포넌트 코드를 수정하지 않고 그대로 사용할 수 있습니다.
// 서버 사이드 렌더링(SSR) 시에는 window 가 없으므로 안전하게 무시합니다.

export const storage = {
  async get(key) {
    if (typeof window === "undefined") return null;
    try {
      const value = window.localStorage.getItem(key);
      return value === null ? null : { key, value };
    } catch {
      return null;
    }
  },
  async set(key, value) {
    if (typeof window === "undefined") return null;
    try {
      window.localStorage.setItem(key, value);
      return { key, value };
    } catch {
      return null;
    }
  },
  async delete(key) {
    if (typeof window === "undefined") return null;
    try {
      window.localStorage.removeItem(key);
      return { key, deleted: true };
    } catch {
      return null;
    }
  },
};
