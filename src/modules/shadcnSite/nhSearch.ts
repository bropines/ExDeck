const origin = 'https://nhentai.net';

export function nhSearchUrl(query:string):string {
  const url = new URL('/search/', origin);
  url.searchParams.set('q', query.trim());
  return url.href;
}

export interface NhCard { title:string; href:string; cover:string }

export function nhCards(rows:Iterable<NhCard>):NhCard[] {
  const unique = new Map<string,NhCard>();
  for (const row of rows) {
    const id = /^(?:https:\/\/nhentai\.net)?\/g\/([1-9]\d{0,11})\/?$/.exec(row.href)?.[1];
    const title = row.title.trim().slice(0,512);
    if (!id || !title || unique.has(id)) continue;
    const cover = /^(?:https:)?\/\/t\d?\.nhentai\.net\/galleries\/\d+\/(?:thumb|cover)\.(?:jpg|jpeg|png|webp|avif)$/.test(row.cover)
      ? new URL(row.cover,origin).href : '';
    unique.set(id, {title,href:origin+'/g/'+id+'/',cover});
    if (unique.size === 30) break;
  }
  return [...unique.values()];
}

export function parseNhSearch(html:string):NhCard[] {
  // A template keeps remote images, scripts and iframes inert. Only text and
  // allowlisted URLs leave it, never nodes supplied by the other site.
  const template = document.createElement('template');
  template.innerHTML = html;
  const root = template.content;
  const cards = nhCards([...root.querySelectorAll('.gallery a.cover[href]')].map(a => {
    const image = a.querySelector('img');
    return {
      href:a.getAttribute('href') || '',
      title:a.querySelector('.caption')?.textContent || image?.getAttribute('alt') || '',
      cover:image?.getAttribute('data-src') || image?.getAttribute('src') || '',
    };
  }));
  if (!cards.length && !/\b(?:no results|no galleries|0 results)\b/i.test(root.querySelector('#content')?.textContent || '')) {
    throw Error('Unrecognized search page');
  }
  return cards;
}
