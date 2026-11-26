const fs = require('node:fs');
const path = require('node:path');

const envPath = path.resolve(__dirname, '.env');
const envValues = {};

if (fs.existsSync(envPath)) {
  for (const line of fs.readFileSync(envPath, 'utf8').split(/\r?\n/)) {
    const match = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$/);
    if (!match) continue;
    const value = match[2].replace(/^(['"])(.*)\1$/, '$2').trim();
    envValues[match[1]] = value;
  }
}

const resolvedBaseUrl = (envValues.BASE_URL || 'http://192.168.0.111:8000/api').trim();

module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    function injectBaseUrl({ types: t }) {
      return {
        visitor: {
          Identifier(p) {
            if (p.isReferencedIdentifier()) {
              const values = {
                __BASE_URL__: resolvedBaseUrl,
                __GOLD_PRICE_API_URL__: envValues.GOLD_PRICE_API_URL || 'https://api.dharun.dev/v1/bullion',
              };
              if (Object.prototype.hasOwnProperty.call(values, p.node.name)) {
                p.replaceWith(t.stringLiteral(values[p.node.name]));
              }
            }
          },
          MemberExpression(p) {
            if (
              p.matchesPattern('process.env.BASE_URL') ||
              p.matchesPattern('process.env.REACT_APP_BASE_URL')
            ) {
              p.replaceWith(t.stringLiteral(resolvedBaseUrl));
            }
          },
        },
      };
    },
  ],
};
