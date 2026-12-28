export interface GMCookie {
  domain: string;
  expirationDate?: number;
  hostOnly?: boolean;
  httpOnly?: boolean;
  name: string;
  path: string;
  sameSite?: 'no_restriction' | 'lax' | 'strict' | 'unspecified';
  secure?: boolean;
  session?: boolean;
  value: string;
}

export interface GMCookieSetDetails {
  url: string;
  name: string;
  value: string;
  domain?: string;
  path?: string;
  secure?: boolean;
  httpOnly?: boolean;
  sameSite?: 'no_restriction' | 'lax' | 'strict';
  expirationDate?: number;
}

export interface GMXhrResponse {
  status: number;
  statusText: string;
  responseText: string;
  responseHeaders: string;
  finalUrl: string;
  response?: unknown;
  error?: string;
}

export interface GMXhrDetails {
  redirect?: 'error' | 'follow' | 'manual';
  method: 'GET' | 'POST';
  url: string;
  headers?: Record<string, string>;
  data?: string | ArrayBuffer | ArrayBufferView | Blob | FormData;
  binary?: boolean;
  responseType?: string;
  overrideMimeType?: string;
  anonymous?: boolean;
  withCredentials?: boolean;
  timeout?: number;
  onload?: (response: GMXhrResponse) => void;
  onerror?: (response: GMXhrResponse) => void;
  ontimeout?: () => void;
}

declare global {
  function GM_getValue<T>(key: string, defaultValue: T): T;
  function GM_setValue<T>(key: string, value: T): void;
  function GM_registerMenuCommand(
    name: string,
    onClick: () => void,
    accessKey?: string,
  ): number | string;
  function GM_unregisterMenuCommand(id: number | string): void;
  function GM_setClipboard(data: string, info?: string): void;
  function GM_xmlhttpRequest(details: GMXhrDetails): void;

  const GM_cookie:
    | {
        list: (
          details: { url?: string; domain?: string; name?: string },
          callback: (cookies: GMCookie[], error?: string) => void,
        ) => void;
        set: (
          details: GMCookieSetDetails,
          callback?: (error?: string) => void,
        ) => void;
      }
    | undefined;
}
