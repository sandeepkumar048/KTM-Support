import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveAssetUrl } from './assetUrl';

test('resolveAssetUrl converts root-relative paths for relative Vite base (./)', () => {
  assert.equal(
    resolveAssetUrl('/assets/kofa/ai-180.jpg', './'),
    './assets/kofa/ai-180.jpg',
  );
  assert.equal(
    resolveAssetUrl('/src/assets/images/vial_lavender_edta_1796145726386.jpg', './'),
    './src/assets/images/vial_lavender_edta_1796145726386.jpg',
  );
});

test('resolveAssetUrl supports root base (/) and GitHub Pages repo subpaths', () => {
  assert.equal(
    resolveAssetUrl('/assets/partners/kofa-logo.png', '/'),
    '/assets/partners/kofa-logo.png',
  );
  assert.equal(
    resolveAssetUrl('/assets/partners/kofa-logo.png', '/ktm-support-web/'),
    '/ktm-support-web/assets/partners/kofa-logo.png',
  );
  assert.equal(
    resolveAssetUrl('assets/partners/kofa-logo.png', '/ktm-support-web'),
    '/ktm-support-web/assets/partners/kofa-logo.png',
  );
});

test('resolveAssetUrl preserves external, data, and empty URLs unchanged', () => {
  assert.equal(resolveAssetUrl('https://example.com/logo.png', './'), 'https://example.com/logo.png');
  assert.equal(resolveAssetUrl('data:image/svg+xml;base64,abc', './'), 'data:image/svg+xml;base64,abc');
  assert.equal(resolveAssetUrl('', './'), '');
});
