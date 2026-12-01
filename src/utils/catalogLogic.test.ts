import test from 'node:test';
import assert from 'node:assert/strict';
import { DIAGNOSTIC_EQUIPMENT, EQUIPMENT_CATEGORIES } from '../data/equipment';
import {
  filterEquipment,
  filterVialsByColor,
  generateReferenceCode,
  getEquipmentSuggestions,
  getHighlightParts,
  groupEquipmentByCategory,
  hasValidationErrors,
  validateContactForm,
  type ContactFormValues,
} from './catalogLogic';

test('filterEquipment filters by category, partner brand, stock availability, and search query', () => {
  const all = filterEquipment(DIAGNOSTIC_EQUIPMENT, {
    category: 'All',
    partner: 'All',
    query: '',
    onlyInStock: false,
  });
  assert.equal(all.length, DIAGNOSTIC_EQUIPMENT.length);
  assert.equal(all.length, 46);

  const specificProtein = filterEquipment(DIAGNOSTIC_EQUIPMENT, {
    category: 'Specific Protein',
    partner: 'All',
    query: '',
    onlyInStock: false,
  });
  assert.equal(specificProtein.length, 5);
  assert.ok(specificProtein.every((item) => item.category === 'Specific Protein'));

  const urinalysis = filterEquipment(DIAGNOSTIC_EQUIPMENT, {
    category: 'Urinalysis',
    partner: 'All',
    query: '',
    onlyInStock: false,
  });
  assert.equal(urinalysis.length, 2);
  assert.ok(urinalysis.every((item) => item.category === 'Urinalysis'));

  const reagents = filterEquipment(DIAGNOSTIC_EQUIPMENT, {
    category: 'Reagents',
    partner: 'All',
    query: '',
    onlyInStock: false,
  });
  assert.equal(reagents.length, 5);
  assert.ok(reagents.every((item) => item.category === 'Reagents'));

  const vials = filterEquipment(DIAGNOSTIC_EQUIPMENT, {
    category: 'Vials',
    partner: 'All',
    query: '',
    onlyInStock: false,
  });
  assert.equal(vials.length, 6);
  assert.ok(vials.every((item) => item.category === 'Vials' && Boolean(item.vialColor)));

  const lavenderSearch = filterEquipment(DIAGNOSTIC_EQUIPMENT, {
    category: 'All',
    partner: 'All',
    query: 'lavender',
    onlyInStock: false,
  });
  assert.equal(lavenderSearch.length, 1);
  assert.equal(lavenderSearch[0].model, 'VIAL-EDTA-PURPLE');

  const kofaOnly = filterEquipment(DIAGNOSTIC_EQUIPMENT, {
    category: 'All',
    partner: 'kofa',
    query: '',
    onlyInStock: false,
  });
  assert.equal(kofaOnly.length, 17);
  assert.ok(kofaOnly.every((item) => item.manufacturerId === 'kofa'));

  const hightopOnly = filterEquipment(DIAGNOSTIC_EQUIPMENT, {
    category: 'All',
    partner: 'hightop',
    query: '',
    onlyInStock: false,
  });
  assert.equal(hightopOnly.length, 13);
  assert.ok(hightopOnly.every((item) => item.manufacturerId === 'hightop'));

  const goldsiteOnly = filterEquipment(DIAGNOSTIC_EQUIPMENT, {
    category: 'All',
    partner: 'goldsite',
    query: '',
    onlyInStock: false,
  });
  assert.equal(goldsiteOnly.length, 16);
  assert.ok(goldsiteOnly.every((item) => item.manufacturerId === 'goldsite'));

  const hightopSearch = filterEquipment(DIAGNOSTIC_EQUIPMENT, {
    category: 'All',
    partner: 'All',
    query: 'Hightop',
    onlyInStock: false,
  });
  assert.equal(hightopSearch.length, 13);
  assert.ok(hightopSearch.some((item) => item.model === 'HTY-1600'));
  assert.ok(hightopSearch.some((item) => item.model === 'Aurora-1000i'));
  assert.ok(hightopSearch.some((item) => item.model === 'HT-115A'));
  assert.ok(hightopSearch.some((item) => item.model === 'VIAL-EDTA-PURPLE'));

  const inStockOnly = filterEquipment(DIAGNOSTIC_EQUIPMENT, {
    category: 'All',
    partner: 'All',
    query: '',
    onlyInStock: true,
  });
  assert.ok(inStockOnly.length < DIAGNOSTIC_EQUIPMENT.length);
  assert.ok(inStockOnly.every((item) => item.availability === 'In Stock — Kathmandu'));
});

test('validateContactForm rejects incomplete or invalid submissions and accepts valid Nepal inquiry input', () => {
  const emptyForm: ContactFormValues = {
    inquiryType: 'Product Information',
    institution: '',
    contactName: '',
    email: 'invalid-email',
    phone: '123',
    province: '',
    notes: '',
  };

  const invalidErrors = validateContactForm(emptyForm);
  assert.equal(hasValidationErrors(invalidErrors), true);
  assert.ok(invalidErrors.institution);
  assert.ok(invalidErrors.contactName);
  assert.ok(invalidErrors.email);
  assert.ok(invalidErrors.phone);
  assert.ok(invalidErrors.province);

  const validForm: ContactFormValues = {
    inquiryType: 'Product Information',
    institution: 'Patan Diagnostic Center',
    contactName: 'Dr. Ramesh Shrestha',
    email: 'lab@patandiagnostic.com.np',
    phone: '+977-9841002233',
    province: 'Bagmati Province (Kathmandu Valley & Surroundings)',
    notes: 'Requesting datasheet and technical demonstration.',
  };

  const validErrors = validateContactForm(validForm);
  assert.equal(hasValidationErrors(validErrors), false);
});

test('generateReferenceCode formats deterministic dated KTM inquiry code', () => {
  const sampleDate = new Date('2026-11-27T10:15:30');
  const code = generateReferenceCode(sampleDate);
  assert.match(code, /^KTM-INQ-20261127-\d{4}$/);
});

test('getEquipmentSuggestions predicts and ranks collaborated partner models and names in real time', () => {
  assert.deepEqual(getEquipmentSuggestions(DIAGNOSTIC_EQUIPMENT, '   '), []);

  const kofaMatches = getEquipmentSuggestions(DIAGNOSTIC_EQUIPMENT, 'kofa');
  assert.equal(kofaMatches.length, 5);
  assert.ok(kofaMatches.every((item) => item.manufacturerId === 'kofa'));

  const modelPrefix = getEquipmentSuggestions(DIAGNOSTIC_EQUIPMENT, 'gpp');
  assert.equal(modelPrefix[0].model, 'GPP-100');

  const v919Prefix = getEquipmentSuggestions(DIAGNOSTIC_EQUIPMENT, 'v919');
  assert.equal(v919Prefix[0].model, 'V919');

  const htyMatches = getEquipmentSuggestions(DIAGNOSTIC_EQUIPMENT, 'hty');
  assert.equal(htyMatches.length, 3);
  assert.ok(htyMatches[0].model.startsWith('HTY'));
  assert.ok(htyMatches.every((item) => item.manufacturerId === 'hightop'));

  const yellowVialMatch = getEquipmentSuggestions(DIAGNOSTIC_EQUIPMENT, 'yellow');
  assert.equal(yellowVialMatch[0].model, 'VIAL-SST-YELLOW');

  const limited = getEquipmentSuggestions(DIAGNOSTIC_EQUIPMENT, 'a', 3);
  assert.equal(limited.length, 3);
});

test('getHighlightParts splits text safely with case-insensitive matches', () => {
  const parts = getHighlightParts('Goldsite Automated 3-Part Hematology Analyzer', 'hema');
  assert.deepEqual(parts, [
    { text: 'Goldsite Automated 3-Part ', match: false },
    { text: 'Hema', match: true },
    { text: 'tology Analyzer', match: false },
  ]);

  const regexSafe = getHighlightParts('System (510k)', '(510');
  assert.deepEqual(regexSafe, [
    { text: 'System ', match: false },
    { text: '(510', match: true },
    { text: 'k)', match: false },
  ]);
});

test('groupEquipmentByCategory organizes catalog into ordered non-empty machine-wise, reagent, and color-wise vial sections', () => {
  const allGroups = groupEquipmentByCategory(DIAGNOSTIC_EQUIPMENT, EQUIPMENT_CATEGORIES);
  assert.equal(allGroups.length, 8);
  assert.deepEqual(
    allGroups.map((g) => [g.indexLabel, g.category, g.items.length]),
    [
      ['01', 'Biochemistry', 12],
      ['02', 'Specific Protein', 5],
      ['03', 'Immunology & CLIA', 5],
      ['04', 'POCT & Rapid', 8],
      ['05', 'Hematology', 3],
      ['06', 'Urinalysis', 2],
      ['07', 'Reagents', 5],
      ['08', 'Vials', 6],
    ],
  );
  assert.equal(allGroups[6].unitPlural, 'kits');
  assert.equal(allGroups[7].unitPlural, 'vial types');
  assert.equal(allGroups[7].capacityLabel, 'Draw / Pack');

  const kofaItems = filterEquipment(DIAGNOSTIC_EQUIPMENT, {
    category: 'All',
    partner: 'kofa',
    query: '',
    onlyInStock: false,
  });
  const kofaGroups = groupEquipmentByCategory(kofaItems, EQUIPMENT_CATEGORIES);
  assert.equal(kofaGroups.length, 5);
  assert.deepEqual(
    kofaGroups.map((g) => [g.indexLabel, g.category, g.items.length]),
    [
      ['01', 'Biochemistry', 6],
      ['02', 'Immunology & CLIA', 3],
      ['03', 'POCT & Rapid', 4],
      ['04', 'Reagents', 2],
      ['05', 'Vials', 2],
    ],
  );
});

test('filterVialsByColor isolates specific ISO 6710 cap colors cleanly', () => {
  const vials = DIAGNOSTIC_EQUIPMENT.filter((item) => item.category === 'Vials');
  assert.equal(filterVialsByColor(vials, 'all').length, 6);

  const yellowOnly = filterVialsByColor(vials, 'yellow');
  assert.equal(yellowOnly.length, 1);
  assert.equal(yellowOnly[0].model, 'VIAL-SST-YELLOW');

  const blueOnly = filterVialsByColor(vials, 'lightblue');
  assert.equal(blueOnly.length, 1);
  assert.equal(blueOnly[0].model, 'VIAL-CIT-BLUE');
});

