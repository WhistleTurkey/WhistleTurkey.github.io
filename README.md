# WhistleTurkey.github.io

[conversion-lib](https://github.com/WhistleTurkey/conversion-lib) 샘플 앱을 GitHub Pages로 배포하는 저장소입니다. 길이, 무게, 부피, 넓이, 온도 등 여러 단위를 브라우저에서 바로 환산할 수 있습니다.

배포 주소: [https://whistleturkey.github.io](https://whistleturkey.github.io)

## 구성

이 저장소는 빌드 없이 동작하는 정적 사이트입니다.

| 경로 | 설명 |
| --- | --- |
| `index.html` | 샘플 앱 화면 |
| `css/styles.css` | 화면 스타일 |
| `js/app.js` | 환산 UI 로직 |
| `src/` | `conversion-lib`에서 가져온 단위 환산 라이브러리 |

`js/app.js`는 `../src/index.js`를 ES 모듈로 불러옵니다.

## 로컬에서 실행

ES 모듈을 쓰므로 HTML 파일을 직접 열지 말고, 정적 서버로 실행합니다.

```bash
python3 -m http.server 8080
```

브라우저에서 [http://localhost:8080/](http://localhost:8080/) 을 엽니다.

## 지원 분류

- 길이 · 너비 · 높이
- 무게 · 질량
- 부피 · 용량
- 넓이 · 면적
- 온도
- 시간
- 속도
- 데이터 용량
- 압력
- 에너지
- 일률
- 각도
- 주파수

미터법, 야드파운드법과 함께 평, 근, 자 같은 한국 전통 단위도 포함합니다.

## 원본 라이브러리

라이브러리 소스, API, 테스트는 [conversion-lib](https://github.com/WhistleTurkey/conversion-lib)에서 관리합니다. 이 저장소의 `src/`는 배포용 복사본입니다.
