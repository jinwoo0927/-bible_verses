# 배포 가이드 (Deployment Guide)

이 애플리케이션은 **Vite (Frontend)** + **Express (Backend)** 구조의 풀스택 앱입니다.

## 1. Vercel 배포 (Serverless)
Vercel에서 Express API와 React를 함께 배포하려면:

1. `vercel.json` 설정:
```json
{
  "rewrites": [
    { "source": "/api/(.*)", "destination": "/api/server.ts" },
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```
2. `api/server.ts` 파일을 생성하여 기존 `server.ts`의 로직을 Serverless Function으로 래핑해야 합니다. (Vercel 공식 문서 'Express.js on Vercel' 참조)

## 2. Firebase App Hosting (최고의 선택)
Firebase의 차세대 호스팅 서비스인 **App Hosting**은 이 앱과 같은 풀스택 아키텍처를 자동으로 감지하고 배포해 줍니다. 가장 추천하는 방법입니다.

---

### 💡 이미지 업로드 이슈의 근본적 해결
이제 **서버사이드 업로드 프록시** 방식을 도입했습니다.
- 브라우저(아이프레임)에서 발생하던 타임아웃/권한 문제를 해결하기 위해, 이미지를 서버로 먼저 보낸 뒤 서버가 Firebase Storage에 올리는 방식입니다.
- 훨씬 안정적이며, 이미지 용량이 커도 서버 간 통신이므로 훨씬 빠릅니다.

### 📱 모바일 웹 최적화 (PWA)
- `index.html`에 모바일 앱처럼 동작하게 하는 메타 태그를 추가했습니다.
- 아이폰/안드로이드에서 "홈 화면에 추가"를 하면 앱처럼 실행됩니다.
