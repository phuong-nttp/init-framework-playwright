export const environments = {
  dev: 'https://dev.example.com',
  staging: 'https://staging.example.com',
  prod: 'https://example.com',
};

export function getBaseUrl(env: keyof typeof environments = 'dev') {
  return environments[env];
}
