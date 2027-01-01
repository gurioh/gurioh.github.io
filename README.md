# Hoon's Dev Log

풀필먼트 출고 시스템을 만드는 백엔드 개발자 오훈의 기술 블로그입니다.

- 사이트: https://gurioh.github.io/
- 주제: 대용량 트래픽, 분산 메시징(Kafka), 출고 도메인 설계, Spring Boot, Cloud/K8s

## 개발

Astro + AstroPaper 기반입니다. Node 24, pnpm 11을 사용합니다.

```bash
pnpm install
pnpm dev      # 로컬 개발 서버
pnpm build    # astro check + 빌드 + Pagefind 검색 인덱스
pnpm lint
pnpm format
```

## 글 쓰기

`src/content/posts/` 아래에 마크다운 파일을 추가합니다.

```markdown
---
title: 글 제목
description: 글 설명
pubDatetime: 2027-01-02T09:00:00+09:00
tags:
  - kafka
---

본문
```

`draft: true`를 넣으면 발행되지 않습니다.

## 배포

`main` 브랜치에 푸시하면 GitHub Actions가 빌드해서 GitHub Pages로 자동 배포합니다.
PR에서는 CI(린트·포맷 검사·빌드)가 돕니다.

## 라이선스

테마는 [AstroPaper](https://github.com/satnaing/astro-paper)(MIT)를 기반으로 합니다.
글의 저작권은 작성자에게 있습니다.
