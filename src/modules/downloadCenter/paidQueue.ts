import { extractGidToken } from '@/core/api';
import { readStored, writeStored } from '@/core/storage';
import { parseKey } from '@/modules/tracker/store';

export type ArchiveKind = 'original' | 'resample';
export type ArchiveJob = {key:string; kind:ArchiveKind};

// Keep references only. Never persist prices, form tokens, download links or consent.
const storageKey = () => 'downloads.archiveReview.' + location.hostname;
export function archiveJobs(input:unknown): ArchiveJob[] {
  const jobs = new Map<string,ArchiveJob>();
  if (Array.isArray(input)) for (const item of input) {
    if (item?.kind !== 'original' && item?.kind !== 'resample') continue;
    const ref = typeof item.key === 'string' && parseKey(item.key);
    if (!ref || !Number.isSafeInteger(ref.gid) || ref.token.length > 64) continue;
    jobs.set(ref.key + ':' + item.kind, {key:ref.key,kind:item.kind});
  }
  return [...jobs.values()];
}

export const readArchiveJobs = () => archiveJobs(readStored(storageKey(), []));
export function queuePaid(urls:URL[], kind:ArchiveKind):number {
  const jobs = readArchiveJobs();
  const additions = urls.filter(url => url.origin === location.origin)
    .map(url => ({key:extractGidToken(url.pathname)?.key,kind}));
  const next = archiveJobs([...jobs,...additions]);
  writeStored(storageKey(),next);
  return next.length - jobs.length;
}

export function removeArchiveJob(job:ArchiveJob) {
  writeStored(storageKey(), readArchiveJobs().filter(item => item.key !== job.key || item.kind !== job.kind));
}
