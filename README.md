# AI PDF 요약기 (AI PDF Summarizer)

PDF 문서를 업로드하면 AI가 핵심 내용을 요약해주는 웹 애플리케이션입니다.

## 주요 기능

- **드래그 & 드롭 업로드**: PDF 파일을 간편하게 업로드
- **텍스트 추출**: PDF.js를 사용한 클라이언트 측 텍스트 추출
- **AI 요약**: OpenRouter API를 통한 AI 요약 생성
- **키워드 추출**: 문서의 핵심 키워드 자동 추출
- **카테고리 분류**: 문서 유형 자동 분류
- **요약 히스토리**: LocalStorage에 최근 10개 요약 저장
- **한글 인터페이스**: 완전한 한국어 UI

## 실행 방법

```bash
# 브라우저에서 직접 열기
start index_pdf.html   # Windows
open index_pdf.html    # macOS
```

## 기술 스택

- **Frontend**: HTML, CSS, JavaScript (프레임워크 없음)
- **PDF 처리**: PDF.js 3.11.174
- **AI 모델**: Google Gemma 3 27B (OpenRouter)
- **저장소**: LocalStorage

## 파일 구조

```
pdf-handler/
├── index_pdf.html          # 메인 애플리케이션 (단일 파일)
├── src/
│   └── modules/
│       ├── pdf-handler.js  # PDF 텍스트 추출 모듈
│       └── api-client.js   # OpenRouter API 클라이언트
├── docs/
│   └── PRD_PDF_SUMMARIZER.md  # 상세 PRD 문서
└── README.md
```

## API 키 설정

1. [OpenRouter](https://openrouter.ai)에서 API 키 발급
2. 앱 우측 상단 "API 키 설정" 버튼 클릭
3. API 키 입력 후 저장

## 지원 브라우저

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 제한사항

- 최대 파일 크기: 10MB
- PDF 형식만 지원
- 이미지 기반 PDF는 텍스트 추출 불가

## 라이선스

MIT License
