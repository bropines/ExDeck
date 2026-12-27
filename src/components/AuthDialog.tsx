import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ClipboardCopy,
  ExternalLink,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  X,
} from 'lucide-react';
import { Alert } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import {
  type AuthState,
  type DiagnosticSnapshot,
  applySavedCookies,
  buildCookieEditorJson,
  isValidIgneous,
  isValidMemberId,
  isValidPassHash,
  parseBulkCookieInput,
  saveState,
  RELOAD_FLAG_KEY,
  DISMISS_FLAG_KEY,
} from '@/lib/cookies';

interface AuthDialogProps {
  open: boolean;
  initialState: AuthState;
  diagnostic: DiagnosticSnapshot;
  onClose: () => void;
  onStateChange: (next: AuthState) => void;
}

type FeedbackState = {
  tone: 'success' | 'destructive' | 'warning';
  message: string;
} | null;

function StatusChip({
  label,
  ok,
  note,
}: {
  label: string;
  ok: boolean;
  note: string;
}) {
  return (
    <div className="flex items-center justify-between rounded-md border border-border bg-background/60 px-2.5 py-1.5">
      <span className="font-mono text-[11px] text-foreground/90">{label}</span>
      <Badge variant={ok ? 'success' : 'warning'}>{note}</Badge>
    </div>
  );
}

export function AuthDialog({
  open,
  initialState,
  diagnostic,
  onClose,
  onStateChange,
}: AuthDialogProps) {
  const [memberId, setMemberId] = useState(initialState.ipb_member_id);
  const [passHash, setPassHash] = useState(initialState.ipb_pass_hash);
  const [igneous, setIgneous] = useState(initialState.igneous);
  const [bulkInput, setBulkInput] = useState('');
  const [autoReload, setAutoReload] = useState(initialState.autoReload);
  const [autoSyncEH, setAutoSyncEH] = useState(initialState.autoSyncEH);
  const [autoOpenOnFail, setAutoOpenOnFail] = useState(
    initialState.autoOpenOnFail,
  );
  const [feedback, setFeedback] = useState<FeedbackState>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    setMemberId(initialState.ipb_member_id);
    setPassHash(initialState.ipb_pass_hash);
    setIgneous(initialState.igneous);
    setAutoReload(initialState.autoReload);
    setAutoSyncEH(initialState.autoSyncEH);
    setAutoOpenOnFail(initialState.autoOpenOnFail);
    setFeedback(null);
  }, [initialState, open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleDismiss();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const cookieStatus = useMemo(() => {
    const cur = diagnostic.currentCookies;
    const curIgn = cur.igneous || '';
    const ignOk = isValidIgneous(curIgn);
    const ignNote = ignOk
      ? 'valid'
      : curIgn
        ? `rejected (${curIgn})`
        : isValidIgneous(initialState.igneous)
          ? 'backed up'
          : 'missing';

    return [
      {
        label: 'ipb_member_id',
        ok: Boolean(cur.ipb_member_id || initialState.ipb_member_id),
        note: cur.ipb_member_id
          ? 'page'
          : initialState.ipb_member_id
            ? 'backed up'
            : 'missing',
      },
      {
        label: 'ipb_pass_hash',
        ok: Boolean(cur.ipb_pass_hash || initialState.ipb_pass_hash),
        note: cur.ipb_pass_hash
          ? 'page'
          : initialState.ipb_pass_hash
            ? 'backed up'
            : 'missing',
      },
      {
        label: 'igneous',
        ok: ignOk || isValidIgneous(initialState.igneous),
        note: ignNote,
      },
    ];
  }, [diagnostic.currentCookies, initialState]);

  if (!open) return null;

  function handleDismiss() {
    sessionStorage.setItem(DISMISS_FLAG_KEY, '1');
    onClose();
  }

  function handleBulkChange(value: string) {
    setBulkInput(value);
    const parsed = parseBulkCookieInput(value);
    let filled = 0;

    if (parsed.ipb_member_id) {
      setMemberId(parsed.ipb_member_id);
      filled += 1;
    }
    if (parsed.ipb_pass_hash) {
      setPassHash(parsed.ipb_pass_hash);
      filled += 1;
    }
    if (parsed.igneous) {
      if (isValidIgneous(parsed.igneous)) {
        setIgneous(parsed.igneous);
        filled += 1;
      } else {
        setFeedback({
          tone: 'warning',
          message: `Ignored invalid igneous value "${parsed.igneous}" from pasted input.`,
        });
        return;
      }
    }

    if (filled > 0) {
      setFeedback({
        tone: 'success',
        message: `Parsed ${filled} cookie field${filled === 1 ? '' : 's'} from pasted input.`,
      });
    }
  }

  async function handleSaveAndApply() {
    const cleanId = memberId.trim();
    const cleanHash = passHash.trim();
    const cleanIgneous = igneous.trim();

    if (cleanId && !isValidMemberId(cleanId)) {
      setFeedback({
        tone: 'destructive',
        message: 'ipb_member_id must contain only digits.',
      });
      return;
    }
    if (cleanHash && !isValidPassHash(cleanHash)) {
      setFeedback({
        tone: 'destructive',
        message: 'ipb_pass_hash must be a hexadecimal string (16-128 chars).',
      });
      return;
    }
    if (cleanIgneous && !isValidIgneous(cleanIgneous)) {
      setFeedback({
        tone: 'destructive',
        message: `Refused to save "${cleanIgneous}" as igneous. Provide a real token.`,
      });
      return;
    }

    setSubmitting(true);
    try {
      const next = saveState({
        ipb_member_id: cleanId,
        ipb_pass_hash: cleanHash,
        igneous: cleanIgneous,
        autoReload,
        autoSyncEH,
        autoOpenOnFail,
      });
      onStateChange(next);
      await applySavedCookies(next);
      sessionStorage.removeItem(RELOAD_FLAG_KEY);
      sessionStorage.removeItem(DISMISS_FLAG_KEY);
      setFeedback({
        tone: 'success',
        message: 'Cookies saved and applied. Reloading page.',
      });
      window.setTimeout(() => location.reload(), 250);
    } finally {
      setSubmitting(false);
    }
  }

  function handleCopyJson() {
    const json = buildCookieEditorJson({
      ...initialState,
      ipb_member_id: memberId.trim(),
      ipb_pass_hash: passHash.trim(),
      igneous: igneous.trim(),
    });
    GM_setClipboard(json);
    setFeedback({
      tone: 'success',
      message: 'Copied Cookie-Editor JSON to clipboard.',
    });
  }

  async function handleRestoreOnly() {
    setSubmitting(true);
    try {
      await applySavedCookies(initialState);
      sessionStorage.removeItem(RELOAD_FLAG_KEY);
      sessionStorage.removeItem(DISMISS_FLAG_KEY);
      setFeedback({
        tone: 'success',
        message: 'Stored cookies restored. Reloading page.',
      });
      window.setTimeout(() => location.reload(), 250);
    } finally {
      setSubmitting(false);
    }
  }

  const isManual = diagnostic.reason === 'manual';

  return (
    <div
      className="fixed inset-0 z-[2147483647] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="eh-auth-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleDismiss();
      }}
    >
      <Card className="w-full max-w-[480px] bg-card/98">
        <CardHeader>
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-2.5">
              <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border bg-secondary">
                {isManual ? (
                  <ShieldCheck className="h-4 w-4 text-emerald-400" />
                ) : (
                  <ShieldAlert className="h-4 w-4 text-amber-400" />
                )}
              </div>
              <div>
                <CardTitle id="eh-auth-title">ExHentai Auth Guard</CardTitle>
                <CardDescription className="mt-1">
                  {diagnostic.summary}
                </CardDescription>
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <Badge variant={diagnostic.gmCookieAvailable ? 'success' : 'outline'}>
                {diagnostic.gmCookieAvailable ? 'GM_cookie' : 'document.cookie'}
              </Badge>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Close dialog"
                onClick={handleDismiss}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          {!isManual && (
            <Alert variant="warning">
              <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-300" />
              <span>{diagnostic.detail}</span>
            </Alert>
          )}

          {/* Explainability: current vs backed-up cookie state */}
          <div className="grid gap-1.5">
            {cookieStatus.map((item) => (
              <StatusChip
                key={item.label}
                label={item.label}
                ok={item.ok}
                note={item.note}
              />
            ))}
          </div>

          {/* Credentials form */}
          <div className="space-y-3">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="eh-member-id">ipb_member_id</Label>
                <Input
                  id="eh-member-id"
                  value={memberId}
                  onChange={(e) => setMemberId(e.target.value)}
                  placeholder="1234567"
                  className="font-mono text-xs"
                  autoComplete="off"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="eh-igneous">igneous</Label>
                <Input
                  id="eh-igneous"
                  value={igneous}
                  onChange={(e) => setIgneous(e.target.value)}
                  placeholder="valid token (not mystery)"
                  className="font-mono text-xs"
                  autoComplete="off"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="eh-pass-hash">ipb_pass_hash</Label>
              <Input
                id="eh-pass-hash"
                value={passHash}
                onChange={(e) => setPassHash(e.target.value)}
                placeholder="32-char hex password hash"
                className="font-mono text-xs"
                autoComplete="off"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="eh-bulk">
                Quick import (Cookie header string or Cookie-Editor JSON)
              </Label>
              <Textarea
                id="eh-bulk"
                value={bulkInput}
                onChange={(e) => handleBulkChange(e.target.value)}
                placeholder="ipb_member_id=...; ipb_pass_hash=...; igneous=..."
                className="font-mono text-xs"
              />
            </div>
          </div>

          {/* User control toggles (PAIR principles) */}
          <div className="space-y-2 rounded-lg border border-border bg-background/40 p-3">
            <div className="flex items-center justify-between gap-3">
              <Label htmlFor="eh-auto-open" className="cursor-pointer font-normal text-muted-foreground">
                Open this dialog automatically when cookies fail
              </Label>
              <Switch
                id="eh-auto-open"
                checked={autoOpenOnFail}
                onCheckedChange={setAutoOpenOnFail}
              />
            </div>
            <div className="flex items-center justify-between gap-3">
              <Label htmlFor="eh-auto-reload" className="cursor-pointer font-normal text-muted-foreground">
                Reload once automatically after restoring Sad Panda
              </Label>
              <Switch
                id="eh-auto-reload"
                checked={autoReload}
                onCheckedChange={setAutoReload}
              />
            </div>
            <div className="flex items-center justify-between gap-3">
              <Label htmlFor="eh-auto-sync" className="cursor-pointer font-normal text-muted-foreground">
                Sync member_id and pass_hash from E-Hentai
              </Label>
              <Switch
                id="eh-auto-sync"
                checked={autoSyncEH}
                onCheckedChange={setAutoSyncEH}
              />
            </div>
          </div>

          {feedback && (
            <Alert variant={feedback.tone}>
              {feedback.tone === 'success' ? (
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
              ) : (
                <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              )}
              <span>{feedback.message}</span>
            </Alert>
          )}
        </CardContent>

        <CardFooter className="flex-wrap">
          <div className="flex items-center gap-1.5">
            <Button variant="outline" size="sm" onClick={handleCopyJson}>
              <ClipboardCopy className="h-3.5 w-3.5" />
              Copy JSON
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                window.open(
                  'https://forums.e-hentai.org/index.php?act=Login',
                  '_blank',
                  'noopener,noreferrer',
                );
              }}
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Forum Login
            </Button>
          </div>
          <div className="flex items-center gap-2">
            {initialState.ipb_member_id && (
              <Button
                variant="secondary"
                size="sm"
                disabled={submitting}
                onClick={handleRestoreOnly}
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Restore
              </Button>
            )}
            <Button
              size="sm"
              disabled={submitting}
              onClick={handleSaveAndApply}
            >
              Save and apply
            </Button>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
