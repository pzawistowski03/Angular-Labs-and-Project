import en from '../../../public/assets/i18n/en.json';
import pl from '../../../public/assets/i18n/pl.json';

interface Translations {
  [key: string]: string | Translations;
}

function flatten(tree: Translations, prefix: string = ''): Map<string, string> {
  const result = new Map<string, string>();
  for (const [key, value] of Object.entries(tree)) {
    const path = prefix + key;
    if (typeof value === 'string') {
      result.set(path, value);
    } else {
      flatten(value, `${path}.`).forEach((v, k) => result.set(k, v));
    }
  }

  return result;
}

describe('translations', () => {
  const english = flatten(en as Translations);
  const polish = flatten(pl as Translations);

  it('should define the same keys in every language', () => {
    const missingInPolish = [...english.keys()].filter((k) => !polish.has(k));
    const missingInEnglish = [...polish.keys()].filter((k) => !english.has(k));

    expect(missingInPolish).toEqual([]);
    expect(missingInEnglish).toEqual([]);
  });

  it('should not contain empty translations', () => {
    const empty = [...english, ...polish]
      .filter(([, value]) => value.trim() === '')
      .map(([key]) => key);

    expect(empty).toEqual([]);
  });

  it('should keep the same interpolation parameters in every language', () => {
    const params = (text: string): string[] =>
      (text.match(/{{\s*\w+\s*}}/g) ?? []).sort();
    const mismatched = [...english.keys()].filter(
      (key) =>
        params(english.get(key) ?? '').join() !==
        params(polish.get(key) ?? '').join()
    );

    expect(mismatched).toEqual([]);
  });
});
