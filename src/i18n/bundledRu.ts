import { profile } from '../modules/siteLocale/profile';
import { orders } from '../modules/siteLocale/orders';
import { perks } from '../modules/siteLocale/perks';
import { RU } from './ru';
import { catalog } from '../modules/siteLocale/catalog';
import { account } from '../modules/siteLocale/account';

export const bundledRu = { ui: RU, site: { ...catalog, ...account, ...profile, ...orders, ...perks } };
