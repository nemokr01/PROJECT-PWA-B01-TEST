# PROJECT PWA 자동 테마분류 TEST 적용안 R001

## 범위

- 저장소: `nemokr01/PROJECT-PWA-B01-TEST`
- 기준 커밋: `d48a8c1a49945ef6ca9b9c3ff4014b76352774f2`
- 격리 브랜치: `theme-auto-classification-mock-r001`
- 작업 범위: TEST 화면의 mock-only 분류 상태 표현과 fail-closed 모듈

## 동작

- 검증된 승인 taxonomy를 확인할 수 없으면 모든 mock 결과를 `UNCLASSIFIED` 및 `INACTIVE`로 둡니다.
- 확정 섹터 ID는 만들지 않습니다. 미승인 후보 상태와 HOLD 사유 필드는 분리해 보존합니다.
- 화면의 기존 섹터 타일 그룹은 시각 예시이며 공통 자동 분류 결과가 아닙니다.
- 종목 상세 카드에서 개인 미분류 선택을 메모리 내에서만 시연합니다. 서버, DB, 계정 저장은 하지 않습니다.
- R089 등록부를 읽거나 수정하지 않으며, 2,771 종목 전체 실행을 수행하지 않습니다.
- OpenDART, 키움, Oracle, Drive API 및 외부 네트워크 호출을 추가하지 않습니다.

## 자체 점검

```sh
node --test tests/theme-classification.test.cjs
```

검증 결과는 동봉된 Evidence와 Manifest를 참고합니다. 이 브랜치는 TEST 코드 검토용이며 배포·taxonomy 승인·활성화 증거가 아닙니다.
