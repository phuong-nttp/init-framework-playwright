const environments = {
  dev: 'https://dev.example.com',
  staging: 'https://staging.example.com',
  prod: 'https://example.com',
};

function getBaseUrl(env = 'dev') {
  return environments[env];
}

module.exports = {
  environments,
  getBaseUrl,
};
