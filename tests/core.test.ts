import { describe, expect, test } from 'bun:test';
import {
  isValidIgneous,
  isValidMemberId,
  isValidPassHash,
  parseBulkCookieInput,
  parseSetCookieHeaders,
} from '../src/modules/auth/cookies';
import { detectPage, detectSite, isAllowedOriginUrl } from '../src/core/router';
import { isNewerVersion } from '../src/core/updater';
import { sortModuleIds } from '../src/core/registry';
import type { EhxModule } from '../src/core/types';

describe('parseBulkCookieInput', () => {
  test('parses standard Cookie header', () => {
    const res = parseBulkCookieInput(
      'ipb_member_id=123; ipb_pass_hash=abcdef0123456789; igneous=xyz999',
    );
    expect(res).toEqual({
      ipb_member_id: '123',
      ipb_pass_hash: 'abcdef0123456789',
      igneous: 'xyz999',
    });
  });

  test('parses malformed strings without semicolons', () => {
    const res = parseBulkCookieInput(
      'Cookie: ipb_member_id=123 ipb_pass_hash: abcdef0123456789, igneous="xyz999"',
    );
    expect(res).toEqual({
      ipb_member_id: '123',
      ipb_pass_hash: 'abcdef0123456789',
      igneous: 'xyz999',
    });
  });

  test('parses Netscape cookies.txt with #HttpOnly_', () => {
    const raw = [
      '# Netscape HTTP Cookie File',
      '#HttpOnly_.exhentai.org\tTRUE\t/\tTRUE\t1800000000\tigneous\txyz999',
      '.exhentai.org\tTRUE\t/\tTRUE\t1800000000\tipb_member_id\t123',
      '.exhentai.org\tTRUE\t/\tTRUE\t1800000000\tipb_pass_hash\tabcdef0123456789',
    ].join('\n');
    expect(parseBulkCookieInput(raw)).toEqual({
      ipb_member_id: '123',
      ipb_pass_hash: 'abcdef0123456789',
      igneous: 'xyz999',
    });
  });

  test('parses Cookie-Editor JSON array', () => {
    const raw = JSON.stringify([
      { name: 'ipb_member_id', value: '123' },
      { name: 'ipb_pass_hash', value: 'abcdef0123456789' },
      { name: 'igneous', value: 'xyz999' },
    ]);
    expect(parseBulkCookieInput(raw)).toEqual({
      ipb_member_id: '123',
      ipb_pass_hash: 'abcdef0123456789',
      igneous: 'xyz999',
    });
  });
});

describe('validators and set-cookie parsing', () => {
  test('validates cookie fields', () => {
    expect(isValidMemberId('12345')).toBe(true);
    expect(isValidMemberId('0abc')).toBe(false);
    expect(isValidPassHash('abcdef0123456789')).toBe(true);
    expect(isValidPassHash('short')).toBe(false);
    expect(isValidIgneous('abc123')).toBe(true);
    expect(isValidIgneous('mystery')).toBe(false);
    expect(isValidIgneous('deleted')).toBe(false);
  });

  test('does not overwrite captured cookie with deleted', () => {
    const headers = [
      'set-cookie: igneous=valid123; path=/',
      'set-cookie: igneous=deleted; path=/',
    ].join('\r\n');
    expect(parseSetCookieHeaders(headers).igneous).toBe('valid123');
  });
});

describe('router, updater, and registry', () => {
  test('detects site and page types', () => {
    expect(detectSite('exhentai.org')).toBe('exhentai');
    expect(detectSite('forums.e-hentai.org')).toBe('forums');
    expect(
      detectPage({
        hostname: 'exhentai.org',
        pathname: '/g/12345/abcdef1234/',
        search: '',
      }),
    ).toBe('galleryDetail');
    expect(isAllowedOriginUrl('https://exhentai.org/')).toBe(true);
    expect(isAllowedOriginUrl('https://evil.example/')).toBe(false);
  });

  test('compares semver versions', () => {
    expect(isNewerVersion('v0.5.0', '0.4.5')).toBe(true);
    expect(isNewerVersion('0.5.0', '0.5.0')).toBe(false);
    expect(isNewerVersion('0.4.9', '0.5.0')).toBe(false);
  });

  test('sorts modules topologically by dependencies', () => {
    const mk = (id: string, after?: string[]): EhxModule => ({
      id,
      name: () => id,
      pages: 'any',
      defaultEnabled: true,
      after,
    });
    expect(sortModuleIds([mk('b', ['a']), mk('c', ['b']), mk('a')])).toEqual([
      'a',
      'b',
      'c',
    ]);
  });
});
