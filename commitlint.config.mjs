const config = {
  extends: ['@commitlint/config-conventional'],
  rules: {
    // One line in English: no body and no signatures.
    'body-empty': [2, 'always'],
    'footer-empty': [2, 'always'],
  },
}

export default config
