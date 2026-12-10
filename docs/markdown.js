// Storybook при перезагрузке ищет заголовок по фрагменту URL без декодирования.
const latin = {
  а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'yo', ж: 'zh', з: 'z',
  и: 'i', й: 'y', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r',
  с: 's', т: 't', у: 'u', ф: 'f', х: 'kh', ц: 'ts', ч: 'ch', ш: 'sh', щ: 'shch',
  ъ: '', ы: 'y', ь: '', э: 'e', ю: 'yu', я: 'ya',
};

export const markdownOptions = {
  slugify: title => title.toLowerCase()
    .replace(/[а-яё]/g, letter => latin[letter])
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, ''),
};
