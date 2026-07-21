// Followingseas 조직 공통 commitlint 설정 — Conventional Commits 1.0.0 기반
// 개별 저장소에 자체 commitlint.config.mjs가 있으면 그 설정이 우선한다
export default {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'type-enum': [
      2,
      'always',
      ['feat', 'fix', 'perf', 'refactor', 'style', 'docs', 'test', 'build', 'ci', 'chore', 'revert']
    ],
    // scope는 클래스·함수명을 허용하므로 대소문자 검사를 하지 않는다
    'scope-case': [0],
    // 제목은 한국어 작성이 기본이라 영문 대소문자 검사를 하지 않는다
    'subject-case': [0],
    'subject-max-length': [2, 'always', 50],
    'subject-full-stop': [2, 'never', '.'],
    'header-max-length': [2, 'always', 72],
    'body-leading-blank': [2, 'always'],
    'footer-leading-blank': [2, 'always']
  }
}
