import { RU } from './ru';
import { catalog } from '../modules/siteLocale/catalog';
import { account } from '../modules/siteLocale/account';

export const bundledRu = { ui: RU, site: { ...catalog, ...account } };
