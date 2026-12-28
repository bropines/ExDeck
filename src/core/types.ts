export type SiteId = 'exhentai' | 'ehentai' | 'forums' | 'other';

export type PageType =
  | 'galleryList'
  | 'favorites'
  | 'galleryDetail'
  | 'reader'
  | 'mpv'
  | 'torrents'
  | 'toplist'
  | 'ehPage'
  | 'uconfig'
  | 'mytags'
  | 'forumLogin'
  | 'forum'
  | 'bounceLogin'
  | 'sadPanda'
  | 'other';

export type DisplayMode = 'm' | 'p' | 'l' | 'e' | 't';

export interface ModuleContext {
  readonly moduleId: string;
  readonly page: PageType;
  readonly site: SiteId;
  onCleanup(fn: () => void): void;
}

export interface MenuCommandSpec {
  id: string;
  label: () => string;
  action: () => void | Promise<void>;
}

export interface EhxModule {
  readonly id: string;
  readonly name: () => string;
  readonly description?: () => string;
  readonly pages: readonly PageType[] | 'any';
  readonly sites?: readonly SiteId[];
  readonly defaultEnabled: boolean;
  readonly locked?: boolean;
  readonly persistent?: boolean;
  readonly requires?: readonly string[];
  readonly after?: readonly string[];
  readonly styles?: string | (() => string);
  early?(): void;
  setup?(ctx: ModuleContext): void;
  mount?(ctx: ModuleContext): void;
  update?(ctx: ModuleContext): void;
  unmount?(ctx: ModuleContext): void;
  menuCommands?(): readonly MenuCommandSpec[];
}
