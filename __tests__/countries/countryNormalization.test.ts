import { summarySchema } from '../../src/features/countries/countryUtils';

test('country summaries normalize the stable code and missing optional fields', () => {
  expect(summarySchema.parse({
    cca3: ' lka ', name: { common: ' Sri Lanka ' }, capital: [null, ' Colombo '], population: 'invalid',
  })).toEqual({ cca3: 'LKA', name: { common: 'Sri Lanka' }, capital: ['Colombo'], population: undefined });
});

test('a record with no usable country code or common name is rejected', () => {
  const result = summarySchema.safeParse({ cca3: 'LK', name: { common: ' ' } });
  expect(result.error?.issues.map(({ path }) => path.join('.'))).toEqual(['cca3', 'name.common']);
});
