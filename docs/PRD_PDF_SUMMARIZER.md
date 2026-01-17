# PRD: PDF 문서 요약 웹 애플리케이션

## 문서 정보
- **프로젝트명**: PDF 문서 요약 웹 애플리케이션
- **문서 버전**: 1.0.0
- **작성일**: 2026-01-16
- **작성자**: Product Planning Manager
- **문서 유형**: Product Requirements Document (PRD)

---

## 1. 제품 개요 (Product Overview)

### 1.1 프로젝트 배경 및 목적

**배경**
- 현대 업무 환경에서 PDF 문서를 읽고 이해하는데 소요되는 시간이 점차 증가하고 있음
- 대량의 보고서, 논문, 계약서 등을 빠르게 파악해야 하는 니즈 증가
- 기존 PDF 요약 도구는 설치형 소프트웨어이거나 복잡한 회원가입이 필요한 경우가 많음

**목적**
- 별도 설치 없이 브라우저에서 즉시 사용 가능한 PDF 요약 솔루션 제공
- AI 기술을 활용한 정확하고 간결한 문서 요약 생성
- 개인정보 보호를 우선시하는 로컬 우선(Local-first) 아키텍처 구현
- 한국어 사용자를 위한 직관적인 UI/UX 제공

### 1.2 비전 및 미션

**비전**
"누구나 간단하게 PDF 문서의 핵심을 파악할 수 있는 세상"

**미션**
- 문서 분석 시간을 90% 이상 단축
- 복잡한 기술 지식 없이도 사용 가능한 접근성 제공
- 사용자의 개인정보와 문서 내용을 완벽하게 보호

### 1.3 성공 지표 (KPIs)

#### 정량적 목표
1. **사용자 경험**
   - 평균 요약 생성 시간: 30초 이내
   - 첫 페이지 로딩 시간: 2초 이내
   - PDF 텍스트 추출 성공률: 95% 이상

2. **기술 성능**
   - 10MB 이하 PDF 파일 처리 성공률: 99%
   - 한글 텍스트 추출 정확도: 95% 이상
   - API 응답 성공률: 98% 이상

3. **사용자 만족도**
   - 요약 품질 만족도: 4.0/5.0 이상
   - 인터페이스 사용 편의성: 4.5/5.0 이상
   - 재사용 의향: 80% 이상

#### 정성적 목표
- 사용자가 "직관적"이라고 느낄 수 있는 UI
- 전문 지식 없이도 즉시 사용 가능한 접근성
- 신뢰할 수 있는 요약 품질

---

## 2. 목표 사용자 (Target Users)

### 2.1 사용자 페르소나

#### 페르소나 1: 대학생 지민 (23세)
- **직업**: 대학원생 (경영학과)
- **상황**: 논문 리뷰를 위해 주당 10-15개의 영문/한글 PDF 논문 분석 필요
- **페인 포인트**:
  - 시간 부족으로 모든 논문을 정독할 수 없음
  - 핵심 내용만 빠르게 파악하고 싶음
  - 유료 서비스는 부담스러움
- **니즈**: 빠르고 정확한 요약, 무료 또는 저렴한 비용, 간단한 사용법

#### 페르소나 2: 직장인 현수 (35세)
- **직업**: 기업 전략기획팀 과장
- **상황**: 일일 평균 5-10건의 보고서, 시장조사 자료, 계약서 검토
- **페인 포인트**:
  - 회의 전 빠른 자료 파악 필요
  - 중요 문서의 기밀 유지 필요
  - 회사 PC에서 별도 프로그램 설치 불가
- **니즈**: 브라우저 기반 실행, 보안성, 빠른 처리 속도

#### 페르소나 3: 프리랜서 민지 (28세)
- **직업**: 번역가/콘텐츠 크리에이터
- **상황**: 다양한 클라이언트로부터 받은 참고 자료(PDF) 분석
- **페인 포인트**:
  - 여러 문서를 빠르게 훑어봐야 함
  - 각 문서의 핵심 메시지 파악 필요
  - 이력 관리로 나중에 다시 참고하고 싶음
- **니즈**: 요약 히스토리 저장, 재요약 기능, 사용 편의성

### 2.2 사용자 세그먼트 분석

| 세그먼트 | 비중 | 주요 특징 | 우선순위 |
|---------|------|-----------|---------|
| 학생/연구자 | 40% | 학술 자료 분석, 비용 민감, 정확도 중시 | High |
| 직장인 | 35% | 업무 효율, 보안 중시, 시간 절약 | High |
| 프리랜서 | 15% | 다양한 문서 유형, 유연한 사용 패턴 | Medium |
| 일반 사용자 | 10% | 가끔 사용, 간단한 요약 니즈 | Low |

### 2.3 사용자 여정 맵 (User Journey Map)

#### 시나리오: 대학원생 지민이 논문 요약하기

```
[발견] → [접근] → [업로드] → [대기] → [확인] → [활용] → [재방문]
```

**상세 여정**

1. **발견 단계**
   - 상황: 논문 검토 필요
   - 행동: 브라우저에서 index_pdf.html 파일 열기
   - 감정: 🙂 기대감
   - 터치포인트: HTML 파일

2. **접근 단계**
   - 상황: 첫 화면 진입
   - 행동: UI 둘러보기, API 키 입력란 확인
   - 감정: 🤔 호기심
   - 터치포인트: 메인 인터페이스

3. **업로드 단계**
   - 상황: PDF 파일 선택
   - 행동: 드래그 앤 드롭 또는 파일 선택 버튼 클릭
   - 감정: 😊 편안함 (직관적 UI)
   - 터치포인트: 파일 업로드 영역

4. **대기 단계**
   - 상황: AI 요약 생성 중
   - 행동: 로딩 인디케이터 확인
   - 감정: ⏳ 기대와 약간의 불안
   - 터치포인트: 로딩 화면

5. **확인 단계**
   - 상황: 요약 결과 표시
   - 행동: 요약문 읽기, 원본과 비교
   - 감정: 😃 만족 또는 🤨 의구심
   - 터치포인트: 결과 표시 영역

6. **활용 단계**
   - 상황: 요약 내용 사용
   - 행동: 텍스트 복사, 스크린샷 저장
   - 감정: 💪 생산성 향상
   - 터치포인트: 결과 영역 인터랙션

7. **재방문 단계**
   - 상황: 다음 논문 분석 필요
   - 행동: 북마크에서 재접근 또는 히스토리 확인
   - 감정: 😎 익숙함과 신뢰
   - 터치포인트: 브라우저 북마크/히스토리

**Pain Points & Solutions**

| 단계 | Pain Point | Solution |
|------|-----------|----------|
| 접근 | API 키를 어디서 받는지 모름 | 명확한 안내 문구 + 링크 제공 |
| 업로드 | 대용량 파일 처리 불확실성 | 파일 크기 제한 명시 + 안내 |
| 대기 | 얼마나 기다려야 할지 모름 | 진행률 표시 + 예상 시간 안내 |
| 확인 | 요약이 정확한지 불확실 | 원본 페이지 번호 참조 추가 |

---

## 3. 사용자 요구사항 (User Requirements)

### 3.1 기능적 요구사항 (Functional Requirements)

#### FR-001: PDF 파일 업로드
- **우선순위**: Must Have (P0)
- **설명**: 사용자가 로컬 디스크에서 PDF 파일을 선택하여 업로드할 수 있어야 함
- **세부사항**:
  - 드래그 앤 드롭 방식 지원
  - 파일 선택 버튼을 통한 업로드 지원
  - 지원 파일 형식: .pdf
  - 파일 크기 제한: 최대 10MB
  - 한 번에 1개 파일만 처리

#### FR-002: PDF 텍스트 추출
- **우선순위**: Must Have (P0)
- **설명**: 업로드된 PDF 파일에서 텍스트를 추출해야 함
- **세부사항**:
  - PDF.js 라이브러리 활용
  - 한글, 영어, 숫자, 특수문자 지원
  - 이미지 기반 PDF는 텍스트 추출 불가 안내
  - 추출 실패 시 명확한 오류 메시지 표시

#### FR-003: AI 요약 생성
- **우선순위**: Must Have (P0)
- **설명**: 추출된 텍스트를 AI가 분석하여 요약문 생성
- **세부사항**:
  - OpenRouter API + DeepSeek V3.1 모델 사용
  - 요약 길이: 원문의 10-20% 수준
  - 핵심 키워드 강조
  - 구조화된 요약 (서론/본론/결론 또는 주요 포인트별)

#### FR-004: 요약 결과 표시
- **우선순위**: Must Have (P0)
- **설명**: 생성된 요약문을 사용자에게 표시
- **세부사항**:
  - 읽기 쉬운 레이아웃
  - 복사 버튼 제공
  - 다운로드 버튼 제공 (TXT 형식)
  - 원본 파일명 표시

#### FR-005: API 키 관리
- **우선순위**: Must Have (P0)
- **설명**: OpenRouter API 키를 입력하고 저장할 수 있어야 함
- **세부사항**:
  - 비밀번호 형식으로 입력 (마스킹 처리)
  - LocalStorage에 안전하게 저장
  - 유효성 검증 기능
  - 키 변경/삭제 기능

#### FR-006: 요약 히스토리 저장
- **우선순위**: Should Have (P1)
- **설명**: 과거 요약 내역을 저장하고 조회할 수 있어야 함
- **세부사항**:
  - LocalStorage 활용
  - 최대 20개 항목 저장
  - 각 항목: 파일명, 요약문, 요약일시 포함
  - 오래된 항목 자동 삭제 (FIFO)
  - 수동 삭제 기능

#### FR-007: 로딩 상태 표시
- **우선순위**: Must Have (P0)
- **설명**: 처리 중임을 사용자에게 시각적으로 알려야 함
- **세부사항**:
  - 애니메이션 로딩 인디케이터
  - 처리 단계별 메시지 (텍스트 추출 중, 요약 생성 중)
  - 예상 소요 시간 안내
  - 취소 버튼 제공

#### FR-008: 에러 처리
- **우선순위**: Must Have (P0)
- **설명**: 오류 발생 시 사용자 친화적인 메시지 표시
- **세부사항**:
  - 파일 형식 오류
  - 파일 크기 초과 오류
  - 텍스트 추출 실패 오류
  - API 호출 실패 오류
  - 네트워크 오류
  - 각 오류별 해결 방법 안내

### 3.2 비기능적 요구사항 (Non-functional Requirements)

#### NFR-001: 성능 (Performance)
- **응답 시간**:
  - 초기 페이지 로딩: 2초 이내
  - PDF 텍스트 추출 (5MB 기준): 5초 이내
  - AI 요약 생성: 20-30초 이내
  - 히스토리 로딩: 1초 이내

- **처리량**:
  - 동시 처리: 단일 파일 (순차 처리)
  - 지원 파일 크기: 최대 10MB
  - 텍스트 길이: 최대 50,000자

#### NFR-002: 보안 (Security)
- **데이터 보호**:
  - 모든 처리는 클라이언트 측에서 수행
  - API 키는 LocalStorage에 암호화 저장 (권장)
  - PDF 내용은 서버에 전송되지 않음 (텍스트만 API로 전송)
  - HTTPS 사용 권장

- **인증/인가**:
  - API 키 유효성 검증
  - 잘못된 키 사용 시 명확한 오류 메시지

#### NFR-003: 사용성 (Usability)
- **직관성**:
  - 사용 설명서 없이 즉시 사용 가능
  - 드래그 앤 드롭으로 손쉬운 파일 업로드
  - 명확한 버튼 레이블링 (한글)

- **접근성**:
  - 키보드 네비게이션 지원
  - 고대비 색상 사용
  - 화면 낭독기 호환성 (ARIA 속성)

#### NFR-004: 호환성 (Compatibility)
- **브라우저 지원**:
  - Chrome 90+
  - Firefox 88+
  - Edge 90+
  - Safari 14+

- **디바이스 지원**:
  - 데스크톱 (우선)
  - 태블릿 (반응형)
  - 모바일 (제한적 지원)

#### NFR-005: 유지보수성 (Maintainability)
- **코드 품질**:
  - 명확한 변수/함수명 (한글 주석)
  - 모듈화된 구조
  - 에러 핸들링 체계화

- **확장성**:
  - 다른 AI 모델로 쉽게 변경 가능
  - 추가 기능 통합 용이

### 3.3 사용자 스토리 (User Stories)

#### US-001: PDF 업로드 및 요약
```
As a 대학원생
I want to PDF 파일을 드래그 앤 드롭으로 업로드하고
So that 빠르게 논문 요약을 받을 수 있다

Acceptance Criteria:
✓ PDF 파일을 드래그 앤 드롭 영역에 놓으면 자동으로 업로드 시작
✓ 파일 선택 버튼을 클릭해도 업로드 가능
✓ 10MB 이하 PDF만 허용
✓ 업로드 중 로딩 인디케이터 표시
✓ 업로드 완료 후 자동으로 텍스트 추출 시작
```

#### US-002: 요약 결과 확인 및 활용
```
As a 직장인
I want to 생성된 요약문을 읽고 복사할 수 있어야
So that 회의 자료로 활용할 수 있다

Acceptance Criteria:
✓ 요약문이 명확하고 읽기 쉬운 형식으로 표시
✓ 복사 버튼 클릭 시 클립보드에 자동 복사
✓ TXT 파일로 다운로드 가능
✓ 원본 파일명과 요약 생성 시간 표시
```

#### US-003: 과거 요약 내역 조회
```
As a 프리랜서
I want to 이전에 요약한 문서들을 다시 확인할 수 있어야
So that 참고 자료로 활용할 수 있다

Acceptance Criteria:
✓ 히스토리 섹션에서 최근 20개 요약 확인 가능
✓ 각 항목에는 파일명, 요약일시, 요약문 포함
✓ 클릭하면 전체 요약문 확장 표시
✓ 개별 항목 삭제 가능
✓ 전체 히스토리 삭제 가능
```

#### US-004: API 키 설정
```
As a 첫 사용자
I want to OpenRouter API 키를 쉽게 입력하고 저장할 수 있어야
So that 매번 입력하지 않고 서비스를 사용할 수 있다

Acceptance Criteria:
✓ API 키 입력란에 명확한 안내 문구 표시
✓ OpenRouter 사이트로 연결되는 링크 제공
✓ 입력한 키는 자동으로 LocalStorage에 저장
✓ 다음 방문 시 자동으로 입력란에 채워짐
✓ 잘못된 키 입력 시 오류 메시지 표시
```

#### US-005: 에러 상황 대응
```
As a 사용자
I want to 오류 발생 시 원인과 해결 방법을 알 수 있어야
So that 문제를 스스로 해결할 수 있다

Acceptance Criteria:
✓ 파일 크기 초과 시 "10MB 이하 파일만 지원합니다" 메시지
✓ 이미지 PDF 시 "텍스트 추출 불가" 메시지와 OCR 대안 안내
✓ API 오류 시 상태 코드별 명확한 설명
✓ 네트워크 오류 시 재시도 버튼 제공
```

---

## 4. 기능 명세 (Feature Specifications)

### 4.1 우선순위 매트릭스 (MoSCoW)

| 기능 | Must Have | Should Have | Could Have | Won't Have |
|------|-----------|-------------|------------|------------|
| PDF 업로드 (드래그 앤 드롭) | ✓ | | | |
| PDF 텍스트 추출 | ✓ | | | |
| AI 요약 생성 | ✓ | | | |
| 요약 결과 표시 | ✓ | | | |
| API 키 관리 | ✓ | | | |
| 로딩 상태 표시 | ✓ | | | |
| 에러 처리 | ✓ | | | |
| 요약 히스토리 저장 | | ✓ | | |
| 복사/다운로드 기능 | | ✓ | | |
| 진행률 표시 | | ✓ | | |
| 요약 길이 조절 | | | ✓ | |
| 다국어 지원 | | | ✓ | |
| 여러 파일 일괄 처리 | | | | ✓ |
| OCR 기능 | | | | ✓ |
| 클라우드 동기화 | | | | ✓ |

### 4.2 핵심 기능 상세 명세

#### Feature 1: PDF 파일 업로드

**개요**
- 사용자가 PDF 파일을 웹 애플리케이션에 업로드하는 기능

**사용자 플로우**
```
사용자 → 드래그 앤 드롭 영역 표시 확인
     → PDF 파일을 드래그하여 영역에 드롭
     → 또는 "파일 선택" 버튼 클릭
     → 파일 탐색기에서 PDF 선택
     → 업로드 시작
     → 파일 유효성 검증
     → 성공 시 다음 단계 진행
     → 실패 시 오류 메시지 표시
```

**기술 요구사항**
- HTML5 File API 사용
- 파일 형식 검증: `file.type === 'application/pdf'`
- 파일 크기 검증: `file.size <= 10 * 1024 * 1024` (10MB)
- 드래그 오버 시 시각적 피드백 (배경색 변경)

**UI 컴포넌트**
```html
<div id="dropZone" class="drop-zone">
  <div class="drop-zone-icon">📄</div>
  <p class="drop-zone-text">PDF 파일을 여기에 드래그하세요</p>
  <p class="drop-zone-subtext">또는</p>
  <button id="fileSelectBtn" class="file-select-btn">파일 선택</button>
  <input type="file" id="fileInput" accept=".pdf" hidden>
  <p class="drop-zone-limit">최대 10MB</p>
</div>
```

**오류 시나리오**
| 오류 상황 | 오류 메시지 | 액션 |
|-----------|-------------|------|
| PDF 아닌 파일 | "PDF 파일만 업로드 가능합니다" | 파일 거부 |
| 10MB 초과 | "파일 크기가 10MB를 초과합니다" | 파일 거부 |
| 손상된 파일 | "파일을 읽을 수 없습니다" | 파일 거부 |
| 빈 파일 | "빈 파일은 처리할 수 없습니다" | 파일 거부 |

**성공 기준**
- ✅ 유효한 PDF 파일 업로드 성공률 99%
- ✅ 드래그 앤 드롭 지원 브라우저에서 100% 작동
- ✅ 파일 선택 버튼은 모든 브라우저에서 작동
- ✅ 오류 메시지가 3초 이내 표시

---

#### Feature 2: PDF 텍스트 추출

**개요**
- 업로드된 PDF에서 텍스트를 추출하여 AI 입력용 데이터로 변환

**처리 플로우**
```
PDF 파일 로드
  ↓
PDF.js 라이브러리로 문서 파싱
  ↓
페이지별 텍스트 추출 (getTextContent())
  ↓
추출된 텍스트 결합 및 정제
  ↓
빈 텍스트 검증
  ↓
성공: 텍스트 반환 / 실패: 에러 처리
```

**기술 요구사항**
- PDF.js CDN: `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js`
- Worker 파일: `pdf.worker.min.js`
- 비동기 처리: `async/await` 사용
- 메모리 최적화: 페이지별 순차 처리

**핵심 코드 구조**
```javascript
async function extractTextFromPDF(file) {
  try {
    const arrayBuffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument(arrayBuffer).promise;
    let fullText = '';

    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const textContent = await page.getTextContent();
      const pageText = textContent.items
        .map(item => item.str)
        .join(' ');
      fullText += pageText + '\n\n';
    }

    if (!fullText.trim()) {
      throw new Error('NO_TEXT_FOUND');
    }

    return fullText.trim();
  } catch (error) {
    handleExtractionError(error);
  }
}
```

**텍스트 정제 규칙**
- 중복 공백 제거: `text.replace(/\s+/g, ' ')`
- 특수문자 보존 (의미 있는 문맥 유지)
- 페이지 번호, 헤더/푸터 제거 (선택적)
- 최대 길이 제한: 50,000자

**오류 시나리오**
| 오류 상황 | 원인 | 처리 방법 |
|-----------|------|-----------|
| 텍스트 없음 | 이미지 기반 PDF | "이미지 기반 PDF는 지원하지 않습니다. OCR 도구 사용을 권장합니다." |
| 암호화된 PDF | 비밀번호 보호 | "암호화된 PDF는 처리할 수 없습니다." |
| 손상된 PDF | 파일 손상 | "PDF 파일이 손상되었습니다." |
| 메모리 부족 | 대용량 파일 | "파일이 너무 큽니다. 더 작은 파일로 시도해주세요." |

**성공 기준**
- ✅ 텍스트 기반 PDF 추출 성공률 95%
- ✅ 한글 텍스트 정확도 95%
- ✅ 5MB PDF 처리 시간 5초 이내

---

#### Feature 3: AI 요약 생성

**개요**
- 추출된 텍스트를 OpenRouter API (DeepSeek V3.1)를 통해 요약

**API 플로우**
```
텍스트 입력 받음
  ↓
프롬프트 구성 (시스템 메시지 + 사용자 메시지)
  ↓
OpenRouter API 호출
  ↓
응답 수신 및 파싱
  ↓
요약문 추출 및 포맷팅
  ↓
UI에 표시
```

**API 호출 명세**
- **Endpoint**: `https://openrouter.ai/api/v1/chat/completions`
- **Method**: POST
- **Headers**:
  ```json
  {
    "Content-Type": "application/json",
    "Authorization": "Bearer {API_KEY}",
    "HTTP-Referer": "{앱 URL}",
    "X-Title": "PDF Summarizer"
  }
  ```
- **Request Body**:
  ```json
  {
    "model": "deepseek/deepseek-chat-v3-0324:free",
    "messages": [
      {
        "role": "system",
        "content": "당신은 전문 요약 AI입니다. 제공된 텍스트의 핵심 내용을 명확하고 간결하게 요약하세요."
      },
      {
        "role": "user",
        "content": "다음 문서를 요약해주세요:\n\n{추출된 텍스트}"
      }
    ],
    "temperature": 0.3,
    "max_tokens": 1000
  }
  ```

**프롬프트 엔지니어링**
```
시스템 프롬프트:
"당신은 문서 요약 전문 AI입니다. 다음 규칙을 따라 요약하세요:
1. 핵심 주제와 목적을 먼저 파악하세요
2. 중요한 정보만 간결하게 포함하세요
3. 원문의 10-20% 길이로 요약하세요
4. 다음 구조를 사용하세요:
   - 📌 주요 내용: (2-3문장)
   - 🔑 핵심 포인트: (3-5개 불릿 포인트)
   - 💡 결론: (1-2문장)
5. 한국어로 명확하고 자연스럽게 작성하세요"

사용자 프롬프트:
"다음 PDF 문서의 내용을 위 형식에 맞춰 요약해주세요:\n\n{텍스트}"
```

**응답 처리**
```javascript
async function summarizeText(text, apiKey) {
  try {
    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
        'HTTP-Referer': window.location.origin,
        'X-Title': 'PDF Summarizer'
      },
      body: JSON.stringify({
        model: 'deepseek/deepseek-chat-v3-0324:free',
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: `다음 문서를 요약해주세요:\n\n${text}` }
        ],
        temperature: 0.3,
        max_tokens: 1000
      })
    });

    if (!response.ok) {
      throw new Error(`API_ERROR_${response.status}`);
    }

    const data = await response.json();
    const summary = data.choices[0].message.content;

    return {
      success: true,
      summary: summary.trim()
    };
  } catch (error) {
    return handleApiError(error);
  }
}
```

**에러 처리**
| HTTP 상태 | 의미 | 사용자 메시지 |
|-----------|------|---------------|
| 401 | 잘못된 API 키 | "API 키가 유효하지 않습니다. 설정을 확인해주세요." |
| 429 | 요청 한도 초과 | "요청 한도를 초과했습니다. 잠시 후 다시 시도해주세요." |
| 500 | 서버 오류 | "서버에 문제가 발생했습니다. 잠시 후 다시 시도해주세요." |
| 503 | 서비스 불가 | "서비스를 일시적으로 사용할 수 없습니다." |
| Timeout | 응답 시간 초과 | "응답 시간이 초과되었습니다. 네트워크를 확인해주세요." |

**재시도 로직**
- 5xx 오류 시 최대 2회 재시도
- 지수 백오프: 1초, 2초, 4초
- 429 오류 시 Retry-After 헤더 확인

**성공 기준**
- ✅ API 호출 성공률 98%
- ✅ 평균 응답 시간 20초 이내
- ✅ 요약 품질 사용자 만족도 4.0/5.0

---

#### Feature 4: 요약 결과 표시

**개요**
- 생성된 요약문을 사용자 친화적인 형태로 화면에 표시

**UI 레이아웃**
```
┌─────────────────────────────────────┐
│  📄 문서 요약 결과                  │
├─────────────────────────────────────┤
│  파일명: example.pdf                │
│  요약 생성: 2026-01-16 15:30       │
├─────────────────────────────────────┤
│                                     │
│  📌 주요 내용                       │
│  [요약 텍스트 2-3문장]             │
│                                     │
│  🔑 핵심 포인트                     │
│  • 포인트 1                         │
│  • 포인트 2                         │
│  • 포인트 3                         │
│                                     │
│  💡 결론                            │
│  [결론 텍스트 1-2문장]             │
│                                     │
├─────────────────────────────────────┤
│  [📋 복사]  [💾 다운로드]  [🔄 재요약] │
└─────────────────────────────────────┘
```

**HTML 구조**
```html
<div id="resultSection" class="result-section hidden">
  <div class="result-header">
    <h2 class="result-title">📄 문서 요약 결과</h2>
    <div class="result-meta">
      <span class="file-name" id="fileName"></span>
      <span class="summary-date" id="summaryDate"></span>
    </div>
  </div>

  <div class="result-content" id="summaryContent">
    <!-- AI 생성 요약이 여기 표시됨 -->
  </div>

  <div class="result-actions">
    <button id="copyBtn" class="action-btn copy-btn">
      📋 복사
    </button>
    <button id="downloadBtn" class="action-btn download-btn">
      💾 다운로드
    </button>
    <button id="retryBtn" class="action-btn retry-btn">
      🔄 재요약
    </button>
  </div>
</div>
```

**인터랙션**
1. **복사 버튼**
   - 클릭 시 요약 텍스트를 클립보드에 복사
   - 성공 시 버튼 텍스트 변경: "✅ 복사됨" (2초간)
   - 실패 시 오류 메시지 표시

2. **다운로드 버튼**
   - 클릭 시 TXT 파일로 다운로드
   - 파일명: `[원본파일명]_요약_[날짜].txt`
   - 내용: 파일명, 요약일시, 요약문 포함

3. **재요약 버튼**
   - 같은 텍스트를 다시 요약 (다른 결과 가능)
   - 확인 다이얼로그: "다시 요약하시겠습니까?"

**애니메이션**
- 요약 결과 등장: fade-in + slide-up (0.5초)
- 버튼 호버: scale 1.05
- 복사 성공: 체크마크 애니메이션

**성공 기준**
- ✅ 결과가 1초 이내에 화면에 렌더링
- ✅ 복사 기능 성공률 100%
- ✅ 다운로드 기능 모든 브라우저에서 작동

---

#### Feature 5: API 키 관리

**개요**
- 사용자가 OpenRouter API 키를 입력하고 로컬에 저장

**UI 컴포넌트**
```html
<div class="api-key-section">
  <label for="apiKeyInput" class="form-label">
    OpenRouter API Key
    <a href="https://openrouter.ai/keys" target="_blank" class="help-link">
      (키 발급받기)
    </a>
  </label>
  <div class="api-key-input-wrapper">
    <input
      type="password"
      id="apiKeyInput"
      class="form-input"
      placeholder="sk-or-v1-..."
      autocomplete="off"
    >
    <button id="toggleKeyBtn" class="toggle-btn" title="보이기/숨기기">
      👁️
    </button>
  </div>
  <p class="api-key-note">
    💡 API 키는 브라우저에만 저장되며 서버로 전송되지 않습니다
  </p>
  <button id="testKeyBtn" class="test-key-btn">
    🔍 키 유효성 검증
  </button>
</div>
```

**로컬 스토리지 저장**
```javascript
// 키 저장
function saveApiKey(key) {
  localStorage.setItem('pdf_summarizer_api_key', key);
  showNotification('API 키가 저장되었습니다', 'success');
}

// 키 불러오기
function loadApiKey() {
  const savedKey = localStorage.getItem('pdf_summarizer_api_key');
  if (savedKey) {
    document.getElementById('apiKeyInput').value = savedKey;
  }
}

// 키 삭제
function deleteApiKey() {
  if (confirm('저장된 API 키를 삭제하시겠습니까?')) {
    localStorage.removeItem('pdf_summarizer_api_key');
    document.getElementById('apiKeyInput').value = '';
    showNotification('API 키가 삭제되었습니다', 'info');
  }
}
```

**키 유효성 검증**
```javascript
async function validateApiKey(apiKey) {
  try {
    const response = await fetch('https://openrouter.ai/api/v1/auth/key', {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${apiKey}`
      }
    });

    if (response.ok) {
      const data = await response.json();
      showNotification('✅ 유효한 API 키입니다', 'success');
      return true;
    } else {
      showNotification('❌ 유효하지 않은 API 키입니다', 'error');
      return false;
    }
  } catch (error) {
    showNotification('⚠️ 검증 중 오류 발생', 'warning');
    return false;
  }
}
```

**보안 고려사항**
- API 키는 password 타입 input으로 마스킹
- LocalStorage 사용 (HTTPS 환경 권장)
- 키는 클라이언트에서만 사용, 백엔드로 전송하지 않음
- 환경 변수 파일(.env)에서 기본 키 로드 가능

**성공 기준**
- ✅ API 키 저장/불러오기 100% 성공
- ✅ 유효성 검증 3초 이내 완료
- ✅ 보안 경고 메시지 명확히 표시

---

#### Feature 6: 요약 히스토리 저장

**개요**
- 과거 요약 내역을 LocalStorage에 저장하고 조회

**데이터 구조**
```javascript
// 히스토리 아이템
{
  id: 'uuid-v4',
  fileName: 'example.pdf',
  summary: '요약 텍스트...',
  timestamp: '2026-01-16T15:30:00.000Z',
  fileSize: 1024000, // bytes
  textLength: 5000  // characters
}

// 히스토리 배열 (최대 20개)
[
  { id: '...', fileName: '...', ... },
  { id: '...', fileName: '...', ... },
  ...
]
```

**저장 로직**
```javascript
function saveToHistory(fileName, summary, fileSize, textLength) {
  const history = loadHistory();

  const newItem = {
    id: generateUUID(),
    fileName,
    summary,
    timestamp: new Date().toISOString(),
    fileSize,
    textLength
  };

  history.unshift(newItem); // 최신 항목을 맨 앞에

  if (history.length > 20) {
    history.pop(); // 가장 오래된 항목 제거
  }

  localStorage.setItem('pdf_summarizer_history', JSON.stringify(history));
  displayHistory(history);
}

function loadHistory() {
  const stored = localStorage.getItem('pdf_summarizer_history');
  return stored ? JSON.parse(stored) : [];
}
```

**UI 표시**
```html
<div class="history-section">
  <div class="history-header">
    <h2 class="history-title">📚 요약 히스토리</h2>
    <button id="clearHistoryBtn" class="clear-history-btn">
      🗑️ 전체 삭제
    </button>
  </div>

  <div id="historyList" class="history-list">
    <!-- 히스토리 항목들이 여기 표시됨 -->
  </div>

  <p class="empty-history" id="emptyHistory" hidden>
    아직 요약 내역이 없습니다
  </p>
</div>

<!-- 히스토리 아이템 템플릿 -->
<div class="history-item">
  <div class="history-item-header">
    <span class="history-file-name">📄 example.pdf</span>
    <span class="history-date">2026-01-16 15:30</span>
  </div>
  <div class="history-summary collapsed" id="summary-{id}">
    요약 텍스트... (클릭하면 전체 보기)
  </div>
  <div class="history-actions">
    <button class="history-btn expand-btn" data-id="{id}">
      더보기
    </button>
    <button class="history-btn delete-btn" data-id="{id}">
      삭제
    </button>
  </div>
</div>
```

**인터랙션**
1. **더보기/접기**
   - 클릭 시 요약 전체 텍스트 표시/숨김 토글
   - 버튼 텍스트 변경: "더보기" ↔ "접기"

2. **개별 삭제**
   - 확인 다이얼로그: "이 항목을 삭제하시겠습니까?"
   - 삭제 후 리스트 즉시 업데이트

3. **전체 삭제**
   - 확인 다이얼로그: "모든 히스토리를 삭제하시겠습니까?"
   - 삭제 후 "아직 요약 내역이 없습니다" 메시지 표시

**최적화**
- 최대 20개 항목 제한으로 LocalStorage 용량 관리
- 각 요약은 최대 2000자로 제한하여 저장
- 페이지 로드 시 히스토리 자동 표시

**성공 기준**
- ✅ 히스토리 저장/로딩 1초 이내
- ✅ 20개 항목 제한 정상 작동
- ✅ 삭제 기능 100% 성공

---

## 5. UI/UX 요구사항

### 5.1 디자인 시스템

#### 컬러 팔레트
```css
:root {
  /* Primary Colors */
  --primary-color: #4A90E2;        /* 메인 브랜드 블루 */
  --primary-hover: #357ABD;        /* 호버 상태 */
  --primary-light: #E8F4FD;        /* 배경용 연한 블루 */

  /* Secondary Colors */
  --secondary-color: #7B68EE;      /* 액센트 보라 */
  --secondary-light: #F0EDFF;      /* 배경용 연한 보라 */

  /* Semantic Colors */
  --success-color: #4CAF50;        /* 성공 녹색 */
  --warning-color: #FF9800;        /* 경고 주황 */
  --error-color: #F44336;          /* 에러 빨강 */
  --info-color: #2196F3;           /* 정보 파랑 */

  /* Neutral Colors */
  --text-primary: #212121;         /* 주요 텍스트 */
  --text-secondary: #757575;       /* 보조 텍스트 */
  --text-disabled: #BDBDBD;        /* 비활성 텍스트 */
  --background: #FFFFFF;           /* 배경 흰색 */
  --background-alt: #F5F5F5;       /* 대체 배경 */
  --border-color: #E0E0E0;         /* 테두리 */

  /* Shadows */
  --shadow-sm: 0 2px 4px rgba(0,0,0,0.1);
  --shadow-md: 0 4px 8px rgba(0,0,0,0.15);
  --shadow-lg: 0 8px 16px rgba(0,0,0,0.2);
}
```

#### 타이포그래피
```css
/* 폰트 패밀리 */
--font-primary: 'Noto Sans KR', 'Malgun Gothic', sans-serif;
--font-mono: 'Consolas', 'Monaco', monospace;

/* 폰트 사이즈 */
--font-size-xs: 0.75rem;    /* 12px */
--font-size-sm: 0.875rem;   /* 14px */
--font-size-base: 1rem;     /* 16px */
--font-size-lg: 1.125rem;   /* 18px */
--font-size-xl: 1.5rem;     /* 24px */
--font-size-2xl: 2rem;      /* 32px */

/* 폰트 굵기 */
--font-weight-normal: 400;
--font-weight-medium: 500;
--font-weight-bold: 700;

/* 라인 높이 */
--line-height-tight: 1.25;
--line-height-normal: 1.5;
--line-height-relaxed: 1.75;
```

#### 간격 시스템
```css
--spacing-xs: 0.25rem;   /* 4px */
--spacing-sm: 0.5rem;    /* 8px */
--spacing-md: 1rem;      /* 16px */
--spacing-lg: 1.5rem;    /* 24px */
--spacing-xl: 2rem;      /* 32px */
--spacing-2xl: 3rem;     /* 48px */
```

#### 테두리 반경
```css
--radius-sm: 4px;
--radius-md: 8px;
--radius-lg: 12px;
--radius-full: 9999px;
```

### 5.2 주요 컴포넌트 스타일

#### 버튼 스타일
```css
/* Primary Button */
.btn-primary {
  background: var(--primary-color);
  color: white;
  padding: 12px 24px;
  border: none;
  border-radius: var(--radius-md);
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-medium);
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: var(--shadow-sm);
}

.btn-primary:hover {
  background: var(--primary-hover);
  box-shadow: var(--shadow-md);
  transform: translateY(-2px);
}

.btn-primary:active {
  transform: translateY(0);
}

.btn-primary:disabled {
  background: var(--text-disabled);
  cursor: not-allowed;
  box-shadow: none;
}

/* Secondary Button */
.btn-secondary {
  background: white;
  color: var(--primary-color);
  border: 2px solid var(--primary-color);
  /* 나머지는 btn-primary와 동일 */
}

/* Icon Button */
.btn-icon {
  padding: 8px;
  border-radius: var(--radius-full);
  /* ... */
}
```

#### 입력 필드 스타일
```css
.form-input {
  width: 100%;
  padding: 12px 16px;
  border: 2px solid var(--border-color);
  border-radius: var(--radius-md);
  font-size: var(--font-size-base);
  font-family: var(--font-primary);
  transition: all 0.3s ease;
}

.form-input:focus {
  outline: none;
  border-color: var(--primary-color);
  box-shadow: 0 0 0 3px var(--primary-light);
}

.form-input::placeholder {
  color: var(--text-disabled);
}

.form-input:disabled {
  background: var(--background-alt);
  color: var(--text-disabled);
  cursor: not-allowed;
}
```

#### 드래그 앤 드롭 영역
```css
.drop-zone {
  border: 3px dashed var(--border-color);
  border-radius: var(--radius-lg);
  padding: var(--spacing-2xl);
  text-align: center;
  background: var(--background-alt);
  transition: all 0.3s ease;
  cursor: pointer;
}

.drop-zone:hover {
  border-color: var(--primary-color);
  background: var(--primary-light);
}

.drop-zone.drag-over {
  border-color: var(--primary-color);
  background: var(--primary-light);
  transform: scale(1.02);
}

.drop-zone-icon {
  font-size: 4rem;
  margin-bottom: var(--spacing-md);
}

.drop-zone-text {
  font-size: var(--font-size-lg);
  color: var(--text-primary);
  margin-bottom: var(--spacing-sm);
}

.drop-zone-subtext {
  font-size: var(--font-size-sm);
  color: var(--text-secondary);
}
```

### 5.3 레이아웃 구조

#### 메인 레이아웃
```
┌───────────────────────────────────────┐
│         Header (앱 제목 + 로고)        │ 80px
├───────────────────────────────────────┤
│                                       │
│         API 키 입력 섹션              │ 120px
│                                       │
├───────────────────────────────────────┤
│                                       │
│      드래그 앤 드롭 업로드 영역       │ 300px
│                                       │
├───────────────────────────────────────┤
│                                       │
│       로딩 상태 / 요약 결과 영역      │ 가변
│                                       │
├───────────────────────────────────────┤
│                                       │
│         히스토리 섹션 (접이식)        │ 가변
│                                       │
└───────────────────────────────────────┘
```

#### 반응형 브레이크포인트
```css
/* Mobile */
@media (max-width: 640px) {
  .container { padding: 16px; }
  .drop-zone { padding: 24px; }
  .btn-primary { width: 100%; }
}

/* Tablet */
@media (min-width: 641px) and (max-width: 1024px) {
  .container { max-width: 90%; }
}

/* Desktop */
@media (min-width: 1025px) {
  .container { max-width: 800px; }
}
```

### 5.4 애니메이션 및 전환 효과

#### 로딩 애니메이션
```css
@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.loading-spinner {
  width: 50px;
  height: 50px;
  border: 4px solid var(--primary-light);
  border-top: 4px solid var(--primary-color);
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

/* 펄스 효과 */
@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

.loading-text {
  animation: pulse 1.5s ease-in-out infinite;
}
```

#### 진입/퇴장 애니메이션
```css
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.fade-in {
  animation: fadeIn 0.5s ease-out;
}

/* 슬라이드 다운 */
@keyframes slideDown {
  from {
    max-height: 0;
    opacity: 0;
  }
  to {
    max-height: 1000px;
    opacity: 1;
  }
}
```

### 5.5 접근성 (Accessibility)

#### ARIA 속성
```html
<!-- 드래그 앤 드롭 영역 -->
<div
  class="drop-zone"
  role="button"
  tabindex="0"
  aria-label="PDF 파일을 드래그하거나 클릭하여 업로드"
>
  ...
</div>

<!-- 로딩 상태 -->
<div role="status" aria-live="polite" aria-busy="true">
  <span class="sr-only">요약을 생성하고 있습니다...</span>
  <div class="loading-spinner"></div>
</div>

<!-- 오류 메시지 -->
<div role="alert" aria-live="assertive" class="error-message">
  파일 업로드에 실패했습니다
</div>
```

#### 키보드 네비게이션
- Tab: 다음 요소로 포커스 이동
- Shift+Tab: 이전 요소로 포커스 이동
- Enter/Space: 버튼 활성화
- Esc: 모달/다이얼로그 닫기

#### 스크린 리더 지원
```html
<!-- 시각적으로 숨기되 스크린 리더용 텍스트 -->
<style>
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0,0,0,0);
  white-space: nowrap;
  border: 0;
}
</style>

<button>
  <span aria-hidden="true">📋</span>
  <span class="sr-only">요약 텍스트 복사</span>
</button>
```

### 5.6 에러/성공 메시지 디자인

#### Toast 알림
```css
.toast {
  position: fixed;
  bottom: 20px;
  right: 20px;
  padding: 16px 24px;
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-lg);
  display: flex;
  align-items: center;
  gap: 12px;
  animation: slideInRight 0.3s ease-out;
  z-index: 1000;
}

.toast.success {
  background: var(--success-color);
  color: white;
}

.toast.error {
  background: var(--error-color);
  color: white;
}

.toast.info {
  background: var(--info-color);
  color: white;
}

@keyframes slideInRight {
  from {
    transform: translateX(400px);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}
```

---

## 6. 기술 아키텍처

### 6.1 시스템 아키텍처 다이어그램

```
┌─────────────────────────────────────────────────────────┐
│                   Client Browser                        │
│                                                          │
│  ┌──────────────────────────────────────────────────┐  │
│  │           index_pdf.html (Single Page)            │  │
│  │                                                   │  │
│  │  ┌─────────────┐  ┌─────────────┐  ┌──────────┐ │  │
│  │  │   HTML      │  │    CSS      │  │   JS     │ │  │
│  │  │  Structure  │  │   Styling   │  │  Logic   │ │  │
│  │  └─────────────┘  └─────────────┘  └──────────┘ │  │
│  │                                                   │  │
│  │  ┌───────────────────────────────────────────┐   │  │
│  │  │         JavaScript Modules               │   │  │
│  │  │  - FileHandler                           │   │  │
│  │  │  - PDFTextExtractor (PDF.js)            │   │  │
│  │  │  - APIClient (OpenRouter)               │   │  │
│  │  │  - StorageManager (LocalStorage)        │   │  │
│  │  │  - UIController                          │   │  │
│  │  └───────────────────────────────────────────┘   │  │
│  └──────────────────────────────────────────────────┘  │
│                          │                              │
│                          │ File API                     │
│                          ▼                              │
│  ┌──────────────────────────────────────────────────┐  │
│  │            Browser APIs                           │  │
│  │  - File API (파일 읽기)                          │  │
│  │  - LocalStorage (데이터 저장)                    │  │
│  │  - Clipboard API (복사 기능)                     │  │
│  │  - Fetch API (HTTP 요청)                         │  │
│  └──────────────────────────────────────────────────┘  │
└─────────────┬─────────────────────────┬─────────────────┘
              │                         │
              │ HTTPS                   │ CDN
              │                         │
              ▼                         ▼
┌─────────────────────────┐   ┌──────────────────────┐
│  OpenRouter API         │   │  PDF.js CDN          │
│  (DeepSeek V3.1 Model)  │   │  - pdf.min.js        │
│                         │   │  - pdf.worker.min.js │
│  Endpoint:              │   └──────────────────────┘
│  /api/v1/chat/          │
│  completions            │
└─────────────────────────┘
```

### 6.2 데이터 플로우

#### 전체 프로세스 플로우
```
사용자 파일 업로드
       │
       ▼
[1] FileHandler: 파일 유효성 검증
    - 파일 형식 확인 (.pdf)
    - 파일 크기 확인 (≤10MB)
       │
       ▼
[2] PDFTextExtractor: PDF 텍스트 추출
    - PDF.js로 문서 파싱
    - 페이지별 텍스트 추출
    - 텍스트 정제 및 결합
       │
       ▼
[3] 추출된 텍스트 검증
    - 텍스트 존재 여부 확인
    - 길이 확인 (≤50,000자)
       │
       ▼
[4] APIClient: OpenRouter API 호출
    - 프롬프트 구성
    - HTTP POST 요청
    - 응답 대기 (타임아웃: 60초)
       │
       ▼
[5] API 응답 처리
    - JSON 파싱
    - 요약문 추출
    - 에러 처리
       │
       ▼
[6] UIController: 결과 표시
    - 요약문 렌더링
    - 액션 버튼 활성화
       │
       ▼
[7] StorageManager: 히스토리 저장
    - LocalStorage에 저장
    - 히스토리 UI 업데이트
```

### 6.3 모듈 구조

#### JavaScript 모듈 설계

```javascript
// ============ FileHandler Module ============
const FileHandler = {
  // 파일 업로드 이벤트 처리
  handleFileUpload(file) {
    return new Promise((resolve, reject) => {
      if (!this.validateFile(file)) {
        reject(new Error('Invalid file'));
        return;
      }
      resolve(file);
    });
  },

  // 파일 유효성 검증
  validateFile(file) {
    const validTypes = ['application/pdf'];
    const maxSize = 10 * 1024 * 1024; // 10MB

    if (!validTypes.includes(file.type)) {
      UIController.showError('PDF 파일만 업로드 가능합니다');
      return false;
    }

    if (file.size > maxSize) {
      UIController.showError('파일 크기는 10MB 이하여야 합니다');
      return false;
    }

    return true;
  }
};

// ============ PDFTextExtractor Module ============
const PDFTextExtractor = {
  // PDF에서 텍스트 추출
  async extract(file) {
    try {
      const arrayBuffer = await file.arrayBuffer();
      const pdf = await pdfjsLib.getDocument(arrayBuffer).promise;

      let fullText = '';
      const totalPages = pdf.numPages;

      for (let i = 1; i <= totalPages; i++) {
        UIController.updateProgress(i, totalPages);
        const page = await pdf.getPage(i);
        const textContent = await page.getTextContent();
        const pageText = textContent.items
          .map(item => item.str)
          .join(' ');
        fullText += pageText + '\n\n';
      }

      return this.cleanText(fullText);
    } catch (error) {
      throw new Error('PDF 텍스트 추출 실패: ' + error.message);
    }
  },

  // 텍스트 정제
  cleanText(text) {
    return text
      .replace(/\s+/g, ' ')  // 중복 공백 제거
      .trim()
      .substring(0, 50000);   // 최대 길이 제한
  }
};

// ============ APIClient Module ============
const APIClient = {
  endpoint: 'https://openrouter.ai/api/v1/chat/completions',
  model: 'deepseek/deepseek-chat-v3-0324:free',
  timeout: 60000, // 60초

  // 요약 요청
  async summarize(text, apiKey) {
    const controller = new AbortController();
    const timeoutId = setTimeout(
      () => controller.abort(),
      this.timeout
    );

    try {
      const response = await fetch(this.endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`,
          'HTTP-Referer': window.location.origin,
          'X-Title': 'PDF Summarizer'
        },
        body: JSON.stringify({
          model: this.model,
          messages: [
            {
              role: 'system',
              content: this.getSystemPrompt()
            },
            {
              role: 'user',
              content: `다음 문서를 요약해주세요:\n\n${text}`
            }
          ],
          temperature: 0.3,
          max_tokens: 1000
        }),
        signal: controller.signal
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error(`API Error: ${response.status}`);
      }

      const data = await response.json();
      return data.choices[0].message.content;

    } catch (error) {
      clearTimeout(timeoutId);
      if (error.name === 'AbortError') {
        throw new Error('요청 시간 초과');
      }
      throw error;
    }
  },

  // 시스템 프롬프트
  getSystemPrompt() {
    return `당신은 문서 요약 전문 AI입니다. 다음 형식으로 요약하세요:

📌 주요 내용
[2-3문장으로 문서의 핵심 내용 요약]

🔑 핵심 포인트
• [중요 포인트 1]
• [중요 포인트 2]
• [중요 포인트 3]

💡 결론
[1-2문장으로 결론 또는 시사점]

규칙:
- 명확하고 간결하게 작성
- 원문의 10-20% 길이로 요약
- 중요한 정보만 포함
- 한국어로 자연스럽게`;
  }
};

// ============ StorageManager Module ============
const StorageManager = {
  STORAGE_KEY: 'pdf_summarizer_history',
  MAX_ITEMS: 20,

  // 히스토리 저장
  saveHistory(fileName, summary, fileSize, textLength) {
    const history = this.loadHistory();

    const newItem = {
      id: this.generateId(),
      fileName,
      summary,
      timestamp: new Date().toISOString(),
      fileSize,
      textLength
    };

    history.unshift(newItem);

    if (history.length > this.MAX_ITEMS) {
      history.pop();
    }

    localStorage.setItem(
      this.STORAGE_KEY,
      JSON.stringify(history)
    );

    return newItem;
  },

  // 히스토리 불러오기
  loadHistory() {
    const stored = localStorage.getItem(this.STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  },

  // 히스토리 삭제
  deleteHistoryItem(id) {
    const history = this.loadHistory();
    const filtered = history.filter(item => item.id !== id);
    localStorage.setItem(
      this.STORAGE_KEY,
      JSON.stringify(filtered)
    );
  },

  // 전체 히스토리 삭제
  clearHistory() {
    localStorage.removeItem(this.STORAGE_KEY);
  },

  // API 키 저장
  saveApiKey(key) {
    localStorage.setItem('pdf_summarizer_api_key', key);
  },

  // API 키 불러오기
  loadApiKey() {
    return localStorage.getItem('pdf_summarizer_api_key') || '';
  },

  // UUID 생성
  generateId() {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'
      .replace(/[xy]/g, c => {
        const r = Math.random() * 16 | 0;
        const v = c === 'x' ? r : (r & 0x3 | 0x8);
        return v.toString(16);
      });
  }
};

// ============ UIController Module ============
const UIController = {
  // 에러 메시지 표시
  showError(message) {
    const errorEl = document.getElementById('errorSection');
    errorEl.textContent = message;
    errorEl.classList.add('active');
    setTimeout(() => {
      errorEl.classList.remove('active');
    }, 5000);
  },

  // 성공 메시지 표시
  showSuccess(message) {
    // Toast 알림 구현
  },

  // 로딩 상태 표시
  showLoading(show, message = '처리 중...') {
    const loadingEl = document.getElementById('loadingSection');
    const loadingText = document.getElementById('loadingText');

    if (show) {
      loadingText.textContent = message;
      loadingEl.classList.add('active');
    } else {
      loadingEl.classList.remove('active');
    }
  },

  // 진행률 업데이트
  updateProgress(current, total) {
    const percent = Math.round((current / total) * 100);
    const progressEl = document.getElementById('progressBar');
    const progressText = document.getElementById('progressText');

    progressEl.style.width = `${percent}%`;
    progressText.textContent = `${current} / ${total} 페이지`;
  },

  // 결과 표시
  displayResult(fileName, summary, timestamp) {
    const resultEl = document.getElementById('resultSection');
    const fileNameEl = document.getElementById('fileName');
    const summaryEl = document.getElementById('summaryContent');
    const dateEl = document.getElementById('summaryDate');

    fileNameEl.textContent = fileName;
    summaryEl.innerHTML = this.formatSummary(summary);
    dateEl.textContent = this.formatDate(timestamp);

    resultEl.classList.add('active');
    resultEl.scrollIntoView({ behavior: 'smooth' });
  },

  // 요약문 포맷팅
  formatSummary(summary) {
    return summary
      .replace(/📌/g, '<span class="icon">📌</span>')
      .replace(/🔑/g, '<span class="icon">🔑</span>')
      .replace(/💡/g, '<span class="icon">💡</span>')
      .replace(/•/g, '<li>')
      .replace(/\n/g, '<br>');
  },

  // 날짜 포맷팅
  formatDate(isoString) {
    const date = new Date(isoString);
    return date.toLocaleString('ko-KR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }
};
```

### 6.4 기술 스택 상세

#### Frontend
- **HTML5**: 구조적 마크업, Semantic 태그 활용
- **CSS3**: Flexbox/Grid 레이아웃, CSS Variables, 애니메이션
- **JavaScript (ES6+)**: 모듈 패턴, async/await, Promise

#### 외부 라이브러리
- **PDF.js**: Mozilla의 PDF 렌더링 라이브러리
  - 버전: 3.11.174 (최신 안정 버전)
  - CDN: `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/`
  - 용도: PDF 파싱 및 텍스트 추출

#### API 서비스
- **OpenRouter API**
  - URL: `https://openrouter.ai/api/v1/`
  - 모델: `deepseek/deepseek-chat-v3-0324:free`
  - 인증: Bearer Token
  - 요금: 무료 티어 사용

#### 브라우저 API
- **File API**: 파일 업로드 및 읽기
- **LocalStorage API**: 클라이언트 측 데이터 저장
- **Fetch API**: HTTP 요청
- **Clipboard API**: 복사 기능
- **Drag and Drop API**: 드래그 앤 드롭 업로드

### 6.5 보안 고려사항

#### 클라이언트 측 보안
1. **API 키 보호**
   - LocalStorage에 저장 (HTTPS 환경 권장)
   - 서버로 전송하지 않음
   - 개발자 도구에서 접근 가능 (사용자 주의 필요)

2. **XSS 방지**
   - 사용자 입력 텍스트 이스케이프 처리
   - `innerHTML` 대신 `textContent` 사용 (가능한 경우)
   - DOMPurify 라이브러리 사용 고려

3. **파일 업로드 보안**
   - 파일 형식 엄격히 검증
   - 파일 크기 제한 강제
   - 악성 PDF 차단 (브라우저 샌드박스 활용)

4. **데이터 프라이버시**
   - PDF 내용은 클라이언트에서만 처리
   - 텍스트만 API로 전송 (원본 파일 전송 안 함)
   - 히스토리는 로컬에만 저장

---

## 7. API 명세

### 7.1 OpenRouter API 상세

#### Endpoint
```
POST https://openrouter.ai/api/v1/chat/completions
```

#### Request Headers
| Header | Value | 필수 | 설명 |
|--------|-------|------|------|
| Content-Type | application/json | ✓ | JSON 요청 |
| Authorization | Bearer {API_KEY} | ✓ | API 인증 키 |
| HTTP-Referer | {앱 URL} | ✓ | 요청 출처 |
| X-Title | PDF Summarizer | ○ | 앱 식별자 |

#### Request Body
```json
{
  "model": "deepseek/deepseek-chat-v3-0324:free",
  "messages": [
    {
      "role": "system",
      "content": "시스템 프롬프트..."
    },
    {
      "role": "user",
      "content": "사용자 메시지..."
    }
  ],
  "temperature": 0.3,
  "max_tokens": 1000,
  "top_p": 0.9,
  "frequency_penalty": 0.0,
  "presence_penalty": 0.0
}
```

#### Request Parameters
| 파라미터 | 타입 | 기본값 | 설명 |
|----------|------|--------|------|
| model | string | 필수 | AI 모델 ID |
| messages | array | 필수 | 대화 메시지 배열 |
| temperature | number | 0.7 | 응답 창의성 (0-2) |
| max_tokens | number | null | 최대 토큰 수 |
| top_p | number | 1.0 | 누적 확률 임계값 |
| frequency_penalty | number | 0.0 | 반복 단어 패널티 |
| presence_penalty | number | 0.0 | 주제 다양성 |

#### Response (Success - 200)
```json
{
  "id": "gen-1234567890",
  "model": "deepseek/deepseek-chat-v3-0324:free",
  "object": "chat.completion",
  "created": 1705401234,
  "choices": [
    {
      "index": 0,
      "message": {
        "role": "assistant",
        "content": "📌 주요 내용\n이 문서는..."
      },
      "finish_reason": "stop"
    }
  ],
  "usage": {
    "prompt_tokens": 1500,
    "completion_tokens": 300,
    "total_tokens": 1800
  }
}
```

#### Response (Error - 4xx/5xx)
```json
{
  "error": {
    "code": "invalid_api_key",
    "message": "Invalid API key provided",
    "type": "authentication_error"
  }
}
```

#### HTTP Status Codes
| 상태 코드 | 의미 | 처리 방법 |
|-----------|------|-----------|
| 200 | 성공 | 응답 데이터 파싱 및 표시 |
| 400 | 잘못된 요청 | 요청 파라미터 확인 안내 |
| 401 | 인증 실패 | API 키 재입력 요청 |
| 429 | 요청 한도 초과 | 재시도 시간 안내 |
| 500 | 서버 오류 | 잠시 후 재시도 안내 |
| 503 | 서비스 불가 | 서비스 상태 확인 안내 |

#### Rate Limiting
- **무료 티어**: 분당 20회, 일일 200회 (모델별 상이)
- **초과 시**: HTTP 429 응답 + `Retry-After` 헤더
- **대응**: 지수 백오프 재시도 구현

### 7.2 환경 변수 파일 (.env)

```bash
# OpenRouter API 설정
OPENROUTER_API_KEY=sk-or-v1-your-api-key-here
OPENROUTER_MODEL=deepseek/deepseek-chat-v3-0324:free

# 애플리케이션 설정
MAX_FILE_SIZE=10485760  # 10MB in bytes
MAX_TEXT_LENGTH=50000   # 최대 텍스트 길이
API_TIMEOUT=60000       # API 타임아웃 (밀리초)

# 히스토리 설정
MAX_HISTORY_ITEMS=20    # 최대 히스토리 개수
```

### 7.3 환경 변수 로딩 (JavaScript)

```javascript
// .env 파일 로딩 (간이 구현)
async function loadEnv() {
  try {
    const response = await fetch('.env');
    const text = await response.text();

    const env = {};
    text.split('\n').forEach(line => {
      if (line && !line.startsWith('#')) {
        const [key, value] = line.split('=');
        env[key.trim()] = value.trim();
      }
    });

    return env;
  } catch (error) {
    console.warn('.env 파일을 로드할 수 없습니다:', error);
    return {};
  }
}

// 사용 예시
const env = await loadEnv();
const apiKey = env.OPENROUTER_API_KEY ||
               localStorage.getItem('pdf_summarizer_api_key');
```

---

## 8. 데이터 저장 구조

### 8.1 LocalStorage 스키마

#### API 키 저장
```javascript
// Key: 'pdf_summarizer_api_key'
// Value: string
localStorage.setItem('pdf_summarizer_api_key', 'sk-or-v1-...');
```

#### 히스토리 저장
```javascript
// Key: 'pdf_summarizer_history'
// Value: JSON string (array of objects)

[
  {
    "id": "uuid-v4-string",
    "fileName": "example.pdf",
    "summary": "📌 주요 내용\n...",
    "timestamp": "2026-01-16T15:30:00.000Z",
    "fileSize": 1024000,        // bytes
    "textLength": 5000,         // characters
    "model": "deepseek-v3"      // 사용한 모델
  },
  // ... 최대 20개 항목
]
```

#### 사용자 설정 저장
```javascript
// Key: 'pdf_summarizer_settings'
// Value: JSON string

{
  "theme": "light",              // light | dark
  "language": "ko",              // ko | en
  "autoSave": true,              // 자동 저장 여부
  "summaryFormat": "structured", // structured | plain
  "notificationsEnabled": true   // 알림 활성화
}
```

### 8.2 데이터 관리 정책

#### 저장 용량 관리
- **히스토리**: 최대 20개 항목 (FIFO)
- **각 요약**: 최대 2000자
- **총 예상 용량**: 약 100KB 이하

#### 데이터 정리 로직
```javascript
function cleanupHistory() {
  const history = StorageManager.loadHistory();

  // 20개 초과 시 오래된 항목 삭제
  if (history.length > 20) {
    history.splice(20);
  }

  // 30일 이상 된 항목 삭제
  const thirtyDaysAgo = Date.now() - (30 * 24 * 60 * 60 * 1000);
  const filtered = history.filter(item => {
    return new Date(item.timestamp).getTime() > thirtyDaysAgo;
  });

  localStorage.setItem(
    'pdf_summarizer_history',
    JSON.stringify(filtered)
  );
}
```

#### 데이터 마이그레이션
```javascript
// 버전 1.0 → 1.1 마이그레이션 예시
function migrateData() {
  const version = localStorage.getItem('data_version');

  if (version !== '1.1') {
    const history = JSON.parse(
      localStorage.getItem('pdf_summarizer_history') || '[]'
    );

    // 새 필드 추가
    history.forEach(item => {
      if (!item.model) {
        item.model = 'deepseek-v3';
      }
    });

    localStorage.setItem(
      'pdf_summarizer_history',
      JSON.stringify(history)
    );
    localStorage.setItem('data_version', '1.1');
  }
}
```

### 8.3 데이터 백업 및 복원

#### 내보내기 (Export)
```javascript
function exportData() {
  const data = {
    history: StorageManager.loadHistory(),
    settings: JSON.parse(
      localStorage.getItem('pdf_summarizer_settings') || '{}'
    ),
    exportDate: new Date().toISOString(),
    version: '1.0'
  };

  const blob = new Blob(
    [JSON.stringify(data, null, 2)],
    { type: 'application/json' }
  );

  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `pdf-summarizer-backup-${Date.now()}.json`;
  a.click();
  URL.revokeObjectURL(url);
}
```

#### 가져오기 (Import)
```javascript
function importData(file) {
  const reader = new FileReader();

  reader.onload = (e) => {
    try {
      const data = JSON.parse(e.target.result);

      // 유효성 검증
      if (!data.history || !Array.isArray(data.history)) {
        throw new Error('Invalid backup file');
      }

      // 데이터 복원
      localStorage.setItem(
        'pdf_summarizer_history',
        JSON.stringify(data.history)
      );

      if (data.settings) {
        localStorage.setItem(
          'pdf_summarizer_settings',
          JSON.stringify(data.settings)
        );
      }

      UIController.showSuccess('데이터를 복원했습니다');
      location.reload();

    } catch (error) {
      UIController.showError('백업 파일을 읽을 수 없습니다');
    }
  };

  reader.readAsText(file);
}
```

---

## 9. 에러 처리 방안

### 9.1 에러 분류 체계

#### 클라이언트 측 에러
| 에러 코드 | 에러명 | 원인 | 사용자 메시지 |
|-----------|--------|------|---------------|
| E001 | INVALID_FILE_TYPE | PDF 아닌 파일 | "PDF 파일만 업로드 가능합니다" |
| E002 | FILE_SIZE_EXCEEDED | 10MB 초과 | "파일 크기는 10MB 이하여야 합니다" |
| E003 | FILE_READ_ERROR | 파일 읽기 실패 | "파일을 읽을 수 없습니다" |
| E004 | NO_TEXT_FOUND | 텍스트 없음 | "이미지 기반 PDF는 지원하지 않습니다" |
| E005 | TEXT_TOO_LONG | 텍스트 초과 | "문서가 너무 깁니다 (최대 50,000자)" |
| E006 | ENCRYPTED_PDF | 암호화 PDF | "암호화된 PDF는 처리할 수 없습니다" |
| E007 | CORRUPTED_PDF | 손상된 PDF | "PDF 파일이 손상되었습니다" |

#### API 관련 에러
| 에러 코드 | HTTP 상태 | 원인 | 사용자 메시지 |
|-----------|-----------|------|---------------|
| A001 | 401 | 잘못된 API 키 | "API 키가 유효하지 않습니다" |
| A002 | 429 | 요청 한도 초과 | "요청 한도를 초과했습니다. {시간} 후 재시도하세요" |
| A003 | 500 | 서버 오류 | "서버에 문제가 발생했습니다" |
| A004 | 503 | 서비스 불가 | "서비스를 일시적으로 사용할 수 없습니다" |
| A005 | - | 타임아웃 | "응답 시간이 초과되었습니다" |
| A006 | - | 네트워크 오류 | "네트워크 연결을 확인해주세요" |

#### LocalStorage 에러
| 에러 코드 | 원인 | 사용자 메시지 |
|-----------|------|---------------|
| S001 | 용량 초과 | "저장 공간이 부족합니다" |
| S002 | 접근 거부 | "브라우저 설정에서 쿠키를 허용해주세요" |
| S003 | 데이터 손상 | "저장된 데이터가 손상되었습니다" |

### 9.2 에러 처리 구현

#### 통합 에러 핸들러
```javascript
class ErrorHandler {
  static handle(error) {
    console.error('Error:', error);

    const errorInfo = this.getErrorInfo(error);

    UIController.showError(
      errorInfo.userMessage,
      errorInfo.actionable
    );

    // 에러 로깅 (선택적)
    this.logError(errorInfo);

    return errorInfo;
  }

  static getErrorInfo(error) {
    const errorMap = {
      // 파일 관련
      'INVALID_FILE_TYPE': {
        code: 'E001',
        userMessage: 'PDF 파일만 업로드 가능합니다',
        actionable: true,
        action: 'selectNewFile'
      },
      'FILE_SIZE_EXCEEDED': {
        code: 'E002',
        userMessage: '파일 크기는 10MB 이하여야 합니다',
        actionable: true,
        action: 'compressPDF'
      },
      'NO_TEXT_FOUND': {
        code: 'E004',
        userMessage: '이미지 기반 PDF는 지원하지 않습니다. OCR 도구를 사용해주세요.',
        actionable: true,
        action: 'useOCR'
      },

      // API 관련
      'API_ERROR_401': {
        code: 'A001',
        userMessage: 'API 키가 유효하지 않습니다. 설정에서 확인해주세요.',
        actionable: true,
        action: 'updateApiKey'
      },
      'API_ERROR_429': {
        code: 'A002',
        userMessage: '요청 한도를 초과했습니다. 잠시 후 다시 시도해주세요.',
        actionable: true,
        action: 'retryLater'
      },
      'TIMEOUT': {
        code: 'A005',
        userMessage: '응답 시간이 초과되었습니다. 네트워크를 확인해주세요.',
        actionable: true,
        action: 'retry'
      }
    };

    const info = errorMap[error.message] || {
      code: 'UNKNOWN',
      userMessage: '알 수 없는 오류가 발생했습니다',
      actionable: false
    };

    info.originalError = error;
    info.timestamp = new Date().toISOString();

    return info;
  }

  static logError(errorInfo) {
    // 콘솔 로그
    console.error('Error Code:', errorInfo.code);
    console.error('Message:', errorInfo.userMessage);
    console.error('Original:', errorInfo.originalError);

    // 선택적: 외부 로깅 서비스 (Sentry, LogRocket 등)
    // Sentry.captureException(errorInfo.originalError);
  }
}
```

#### 파일 처리 에러 핸들링
```javascript
async function processFile(file) {
  try {
    // 파일 유효성 검증
    if (!file.type.includes('pdf')) {
      throw new Error('INVALID_FILE_TYPE');
    }

    if (file.size > 10 * 1024 * 1024) {
      throw new Error('FILE_SIZE_EXCEEDED');
    }

    // 텍스트 추출
    UIController.showLoading(true, 'PDF 텍스트 추출 중...');
    const text = await PDFTextExtractor.extract(file);

    if (!text || text.trim().length === 0) {
      throw new Error('NO_TEXT_FOUND');
    }

    if (text.length > 50000) {
      throw new Error('TEXT_TOO_LONG');
    }

    return text;

  } catch (error) {
    ErrorHandler.handle(error);
    throw error;

  } finally {
    UIController.showLoading(false);
  }
}
```

#### API 호출 에러 핸들링
```javascript
async function callSummarizeAPI(text, apiKey) {
  const maxRetries = 2;
  let attempt = 0;

  while (attempt <= maxRetries) {
    try {
      const response = await APIClient.summarize(text, apiKey);
      return response;

    } catch (error) {
      attempt++;

      // 재시도 가능한 에러인지 확인
      const shouldRetry =
        error.message.includes('500') ||
        error.message.includes('503') ||
        error.message === 'TIMEOUT';

      if (shouldRetry && attempt <= maxRetries) {
        // 지수 백오프
        const delay = Math.pow(2, attempt) * 1000;
        UIController.showLoading(
          true,
          `재시도 중... (${attempt}/${maxRetries})`
        );
        await new Promise(resolve => setTimeout(resolve, delay));
        continue;
      }

      // 재시도 불가 또는 최대 시도 초과
      ErrorHandler.handle(error);
      throw error;
    }
  }
}
```

### 9.3 사용자 안내 메시지

#### 에러 메시지 UI
```html
<div class="error-container" id="errorContainer" hidden>
  <div class="error-icon">⚠️</div>
  <div class="error-content">
    <h3 class="error-title" id="errorTitle">오류가 발생했습니다</h3>
    <p class="error-message" id="errorMessage"></p>
    <div class="error-actions" id="errorActions">
      <!-- 동적으로 생성되는 액션 버튼들 -->
    </div>
  </div>
  <button class="error-close" id="errorClose">✕</button>
</div>
```

#### 액션 버튼 생성
```javascript
function showErrorWithAction(errorInfo) {
  const actionsMap = {
    'selectNewFile': {
      label: '다른 파일 선택',
      handler: () => document.getElementById('fileInput').click()
    },
    'updateApiKey': {
      label: 'API 키 수정',
      handler: () => document.getElementById('apiKeyInput').focus()
    },
    'retry': {
      label: '다시 시도',
      handler: () => retryLastOperation()
    },
    'compressPDF': {
      label: 'PDF 압축 도구 보기',
      handler: () => window.open('https://www.ilovepdf.com/compress_pdf', '_blank')
    },
    'useOCR': {
      label: 'OCR 도구 추천',
      handler: () => showOCRRecommendations()
    }
  };

  const errorContainer = document.getElementById('errorContainer');
  const errorMessage = document.getElementById('errorMessage');
  const errorActions = document.getElementById('errorActions');

  errorMessage.textContent = errorInfo.userMessage;

  if (errorInfo.actionable && errorInfo.action) {
    const action = actionsMap[errorInfo.action];
    if (action) {
      const btn = document.createElement('button');
      btn.className = 'error-action-btn';
      btn.textContent = action.label;
      btn.onclick = action.handler;
      errorActions.appendChild(btn);
    }
  }

  errorContainer.hidden = false;
}
```

---

## 10. 개발 마일스톤

### 10.1 프로젝트 일정 개요

**총 개발 기간**: 3주 (15 영업일)

```
Sprint 1: 기본 기능 구현 (Week 1)
  ↓
Sprint 2: 핵심 기능 완성 (Week 2)
  ↓
Sprint 3: 최적화 및 배포 (Week 3)
```

### 10.2 상세 마일스톤

#### Sprint 1: 기본 기능 구현 (5일)

**목표**: 파일 업로드 및 텍스트 추출 기능 완성

| 일차 | 작업 항목 | 산출물 | 담당 |
|------|-----------|--------|------|
| Day 1 | 프로젝트 셋업 및 환경 구성 | - 프로젝트 구조 생성<br>- HTML 기본 골격<br>- CSS 디자인 시스템 | Frontend Dev |
| Day 2 | 파일 업로드 UI 구현 | - 드래그 앤 드롭 컴포넌트<br>- 파일 선택 버튼<br>- 파일 유효성 검증 | Frontend Dev |
| Day 3 | PDF.js 통합 | - PDF.js 라이브러리 로드<br>- 텍스트 추출 로직<br>- 페이지별 처리 | Frontend Dev |
| Day 4 | API 키 관리 구현 | - API 키 입력 UI<br>- LocalStorage 저장/로드<br>- 유효성 검증 | Frontend Dev |
| Day 5 | Sprint 1 테스트 및 버그 수정 | - 통합 테스트<br>- 버그 수정<br>- 코드 리뷰 | Full Team |

**완료 기준**:
- ✅ PDF 파일 업로드 성공률 99%
- ✅ 텍스트 추출 정확도 90% 이상
- ✅ API 키 저장/로드 100% 작동
- ✅ 주요 브라우저(Chrome, Firefox, Edge) 호환

---

#### Sprint 2: 핵심 기능 완성 (5일)

**목표**: AI 요약 및 결과 표시 기능 완성

| 일차 | 작업 항목 | 산출물 | 담당 |
|------|-----------|--------|------|
| Day 6 | OpenRouter API 통합 | - API 클라이언트 구현<br>- 프롬프트 엔지니어링<br>- 응답 파싱 | Backend Dev |
| Day 7 | 요약 결과 UI 구현 | - 결과 표시 컴포넌트<br>- 포맷팅 로직<br>- 애니메이션 적용 | Frontend Dev |
| Day 8 | 복사/다운로드 기능 | - 클립보드 복사<br>- TXT 파일 다운로드<br>- 재요약 기능 | Frontend Dev |
| Day 9 | 히스토리 기능 구현 | - 히스토리 저장 로직<br>- 히스토리 UI<br>- 삭제 기능 | Frontend Dev |
| Day 10 | Sprint 2 테스트 및 통합 | - E2E 테스트<br>- 성능 최적화<br>- 버그 수정 | Full Team |

**완료 기준**:
- ✅ API 호출 성공률 98%
- ✅ 평균 요약 생성 시간 30초 이내
- ✅ 복사/다운로드 기능 100% 작동
- ✅ 히스토리 최대 20개 제한 정상 작동

---

#### Sprint 3: 최적화 및 배포 (5일)

**목표**: 에러 처리, 성능 최적화, 배포 준비

| 일차 | 작업 항목 | 산출물 | 담당 |
|------|-----------|--------|------|
| Day 11 | 에러 처리 강화 | - 통합 에러 핸들러<br>- 에러 메시지 UI<br>- 재시도 로직 | Frontend Dev |
| Day 12 | 성능 최적화 | - 코드 스플리팅<br>- 이미지 최적화<br>- 번들 크기 줄이기 | Frontend Dev |
| Day 13 | 접근성 및 반응형 | - ARIA 속성 추가<br>- 키보드 네비게이션<br>- 모바일 최적화 | Frontend Dev |
| Day 14 | 문서화 및 QA | - 사용 가이드 작성<br>- README 업데이트<br>- 최종 QA 테스트 | Full Team |
| Day 15 | 배포 및 모니터링 | - GitHub Pages 배포<br>- 모니터링 설정<br>- 릴리스 노트 | DevOps |

**완료 기준**:
- ✅ 모든 주요 에러 시나리오 커버
- ✅ 초기 로딩 시간 2초 이내
- ✅ Lighthouse 접근성 점수 90 이상
- ✅ 주요 브라우저 + 모바일 테스트 완료
- ✅ 배포 성공 및 안정성 확인

---

### 10.3 의존성 및 리스크 관리

#### 주요 의존성
```mermaid
graph TD
    A[프로젝트 시작] --> B[HTML/CSS 기본 구조]
    B --> C[파일 업로드 기능]
    C --> D[PDF 텍스트 추출]
    D --> E[API 통합]
    E --> F[결과 표시]
    F --> G[히스토리 기능]
    G --> H[에러 처리]
    H --> I[최적화]
    I --> J[배포]
```

#### 리스크 매트릭스

| 리스크 | 발생 확률 | 영향도 | 완화 전략 | 담당 |
|--------|-----------|--------|-----------|------|
| PDF.js 호환성 문제 | Medium | High | - 사전 테스트<br>- 대체 라이브러리 준비 | Frontend Dev |
| OpenRouter API 불안정 | Low | High | - 재시도 로직 구현<br>- 폴백 모델 준비 | Backend Dev |
| 대용량 PDF 성능 저하 | High | Medium | - 파일 크기 제한<br>- 텍스트 길이 제한 | Frontend Dev |
| LocalStorage 용량 초과 | Low | Low | - 히스토리 개수 제한<br>- 정리 로직 구현 | Frontend Dev |
| 브라우저 호환성 | Medium | Medium | - 폴리필 사용<br>- 광범위한 테스트 | QA |

#### 일정 버퍼
- 각 Sprint 마지막 날은 버퍼 포함 (예상치 못한 이슈 대응)
- 총 3일의 여유 일정 확보 (각 Sprint당 1일)

---

### 10.4 배포 전략

#### 배포 플랫폼
- **GitHub Pages**: 무료 정적 호스팅
- **URL**: `https://[username].github.io/pdf-summarizer`
- **장점**:
  - 무료
  - HTTPS 기본 제공
  - CI/CD 간편
  - Git 기반 버전 관리

#### 배포 프로세스
```bash
# 1. 빌드 (필요시)
npm run build

# 2. GitHub에 푸시
git add .
git commit -m "Release v1.0.0"
git push origin main

# 3. GitHub Pages 활성화
# Settings > Pages > Source: main branch

# 4. 배포 확인
# https://[username].github.io/pdf-summarizer
```

#### 버전 관리 전략
- **Semantic Versioning**: `MAJOR.MINOR.PATCH`
  - MAJOR: 호환되지 않는 API 변경
  - MINOR: 기능 추가 (하위 호환)
  - PATCH: 버그 수정
- **Git Tagging**: 각 릴리스에 태그 생성
  ```bash
  git tag -a v1.0.0 -m "Initial release"
  git push origin v1.0.0
  ```

#### 롤백 계획
- Git을 통한 빠른 롤백 가능
- 이전 버전으로 체크아웃 후 재배포
  ```bash
  git checkout v1.0.0
  git push -f origin main
  ```

---

### 10.5 출시 후 계획

#### Phase 1: 모니터링 (출시 후 1주)
- 사용자 피드백 수집
- 에러 모니터링
- 성능 지표 추적
- 긴급 버그 수정

#### Phase 2: 개선 (출시 후 1개월)
- 사용자 요청 기능 우선순위 결정
- UI/UX 개선
- 성능 최적화
- v1.1.0 릴리스 계획

#### Phase 3: 확장 (출시 후 3개월)
- 추가 AI 모델 지원
- 요약 길이 조절 기능
- 다국어 지원
- v2.0.0 메이저 업데이트

---

## 11. 부록

### 11.1 참고 자료

#### 기술 문서
- [PDF.js Documentation](https://mozilla.github.io/pdf.js/)
- [OpenRouter API Docs](https://openrouter.ai/docs)
- [DeepSeek Model Card](https://openrouter.ai/models/deepseek/deepseek-chat-v3-0324)
- [MDN Web Docs - File API](https://developer.mozilla.org/en-US/docs/Web/API/File)
- [MDN Web Docs - LocalStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)

#### 디자인 참고
- [Material Design Guidelines](https://m3.material.io/)
- [Web Content Accessibility Guidelines (WCAG)](https://www.w3.org/WAI/WCAG21/quickref/)

### 11.2 용어 사전

| 용어 | 설명 |
|------|------|
| PDF | Portable Document Format, Adobe의 문서 형식 |
| OCR | Optical Character Recognition, 광학 문자 인식 |
| LocalStorage | 브라우저 로컬 저장소 API |
| API Key | API 인증을 위한 키 |
| Token | AI 모델의 입출력 단위 |
| CORS | Cross-Origin Resource Sharing, 교차 출처 리소스 공유 |
| CDN | Content Delivery Network, 콘텐츠 전송 네트워크 |
| ARIA | Accessible Rich Internet Applications, 웹 접근성 표준 |

### 11.3 FAQ

**Q1: API 키는 어디서 받나요?**
A: [OpenRouter 웹사이트](https://openrouter.ai/keys)에서 무료 계정 생성 후 발급받을 수 있습니다.

**Q2: 무료로 사용할 수 있나요?**
A: 네, DeepSeek V3.1 무료 모델을 사용하면 무료로 이용 가능합니다. 단, 일일 요청 한도가 있습니다.

**Q3: 이미지 기반 PDF도 요약할 수 있나요?**
A: 아니요, 현재 버전은 텍스트 기반 PDF만 지원합니다. 이미지 기반 PDF는 OCR 도구를 먼저 사용해야 합니다.

**Q4: 데이터는 어디에 저장되나요?**
A: 모든 데이터(API 키, 히스토리)는 브라우저의 LocalStorage에만 저장되며, 외부 서버로 전송되지 않습니다.

**Q5: 요약 품질을 개선할 수 있나요?**
A: 프롬프트를 수정하거나, 다른 AI 모델을 사용하여 품질을 조정할 수 있습니다.

---

## 12. 변경 이력

| 버전 | 날짜 | 변경 내용 | 작성자 |
|------|------|-----------|--------|
| 1.0.0 | 2026-01-16 | 최초 PRD 작성 | Product Planning Manager |

---

## 문서 승인

| 역할 | 이름 | 서명 | 날짜 |
|------|------|------|------|
| Product Manager | | | |
| Tech Lead | | | |
| UX Designer | | | |
| Stakeholder | | | |

---

**문서 끝**
