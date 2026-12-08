# lectionary.daworks.io
한국 개신교회용 성서일과(교회력 독서표) 정적 웹앱. 도서출판KMC 제공, 디자인아레테 제작.

## 버전
- Vite `^5.4.20`, Sass `^1.79.4` (package.json), 패키지 매니저 pnpm

## 배포
- `pnpm run build` → `dist/` 정적 파일. **`dist/`를 git에 커밋**한다 (서버는 빌드하지 않음).
- 운영: https://lectionary.kmc.or.kr — 서버의 프로젝트 디렉터리가 이 저장소의 git 체크아웃이고 nginx root는 `dist/`.
- 절차: PR → `main` 머지 → 서버 프로젝트 디렉터리에서 `git pull --ff-only`. (공개 저장소이므로 서버 주소·경로는 여기 적지 않는다)
- Cloudflare가 HTML까지 엣지 캐시함(며칠). 퍼지 권한이 없으면 해시 바뀐 옛 `dist/asset/*` 파일을 바로 지우지 말 것 — 캐시된 옛 HTML이 그 파일을 요청한다.
- 다음 해 미리보기: `<연도>/index.html`을 만들고 `vite.config.mjs` input에 추가 → `/<연도>/`로 제공.
