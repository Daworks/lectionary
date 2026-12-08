# lectionary.daworks.io
한국 개신교회용 성서일과(교회력 독서표) 정적 웹앱. 도서출판KMC 제공, 디자인아레테 제작.

## 버전
- Vite `^5.4.20`, Sass `^1.79.4` (package.json), 패키지 매니저 pnpm

## 배포
- `pnpm run build` → `dist/` 정적 파일. **`dist/`를 git에 커밋**한다 (서버는 빌드하지 않음).
- 운영: https://lectionary.kmc.or.kr — nginx root는 서버 프로젝트 디렉터리의 `dist/`. (공개 저장소이므로 서버 주소·계정·경로는 여기 적지 않는다)
- 절차: PR → `main` 머지 → 로컬 `main`에서 빌드한 `dist/`를 배포 계정으로 rsync.
  - `rsync -avzc --no-perms -e ssh dist/ <배포계정>:<프로젝트경로>/dist/` — 반드시 `--dry-run --itemize-changes`로 먼저 확인
  - `-c`: 내용(체크섬) 기준 비교 / `--no-perms`: 서버 파일 권한 유지
  - `--delete` 쓰지 말 것: Cloudflare에 캐시된 옛 HTML이 해시 바뀐 옛 `dist/asset/*`을 계속 요청한다.
  - 서버 디렉터리도 이 저장소의 git 체크아웃이므로, 배포할 `dist/`는 `main`에 커밋된 것과 같아야 한다 (서버 git 작업 트리가 더러워지지 않게).
- Cloudflare가 HTML까지 엣지 캐시함(며칠~수십 일). 배포 후 바뀐 페이지 URL은 Cloudflare에서 퍼지 필요. `?v=<날짜>` 쿼리로 요청하면 캐시를 우회해 새 내용을 확인할 수 있다.
- 다음 해 미리보기: `<연도>/index.html`을 만들고 `vite.config.mjs` input에 추가 → `/<연도>/`로 제공.
