import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ClipboardCopy,
  ExternalLink,
  Loader2,
  LogIn,
  RefreshCw,
  X,
} from 'lucide-react';
import { Alert } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import {
  DISMISS_FLAG_KEY,
  RELOAD_FLAG_KEY,
  type AuthState,
  type DiagnosticSnapshot,
  applySavedCookies,
  buildCookieEditorJson,
  isValidIgneous,
  isValidMemberId,
  isValidPassHash,
  loginViaForum,
  parseBulkCookieInput,
  saveState,
  setPendingReturnUrl,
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

export function AuthDialog({
  open,
  initialState,
  diagnostic,
  onClose,
  onStateChange,
}: AuthDialogProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showAdvanced, setShowAdvanced] = useState(false);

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
  const [suggestBrowserLogin, setSuggestBrowserLogin] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    setMemberId(initialState.ipb_member_id);
    setPassHash(initialState.ipb_pass_hash);
    setIgneous(initialState.igneous);
    setAutoReload(initialState.autoReload);
    setAutoSyncEH(initialState.autoSyncEH);
    setAutoOpenOnFail(initialState.autoOpenOnFail);
    setFeedback(null);
    setSuggestBrowserLogin(false);
  }, [initialState, open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleDismiss();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  if (!open) return null;

  function handleDismiss() {
    sessionStorage.setItem(DISMISS_FLAG_KEY, '1');
    onClose();
  }

  async function handleLoginSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setFeedback(null);
    setSuggestBrowserLogin(false);

    try {
      const result = await loginViaForum(username, password);
      if (result.ok) {
        onStateChange(result.state);
        sessionStorage.removeItem(RELOAD_FLAG_KEY);
        sessionStorage.removeItem(DISMISS_FLAG_KEY);
        setFeedback({
          tone: result.igneousFound ? 'success' : 'warning',
          message: result.igneousFound
            ? 'Signed in. Reloading...'
            : 'Signed in, but no access token was returned yet. Reloading...',
        });
        window.setTimeout(() => location.reload(), 300);
        return;
      }

      setSuggestBrowserLogin(result.needsBrowserLogin);
      setFeedback({
        tone: result.needsBrowserLogin ? 'warning' : 'destructive',
        message: result.message,
      });
    } finally {
      setSubmitting(false);
    }
  }

  function handleContinueInBrowser() {
    setPendingReturnUrl(location.href);
    location.href = 'https://forums.e-hentai.org/index.php?act=Login';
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
          message: `Ignored invalid token "${parsed.igneous}".`,
        });
        return;
      }
    }

    if (filled > 0) {
      setFeedback({
        tone: 'success',
        message: `Loaded ${filled} field${filled === 1 ? '' : 's'}.`,
      });
    }
  }

  async function handleSaveAdvanced() {
    const cleanId = memberId.trim();
    const cleanHash = passHash.trim();
    const cleanIgneous = igneous.trim();

    if (cleanId && !isValidMemberId(cleanId)) {
      setFeedback({
        tone: 'destructive',
        message: 'Member ID must contain only digits.',
      });
      return;
    }
    if (cleanHash && !isValidPassHash(cleanHash)) {
      setFeedback({
        tone: 'destructive',
        message: 'Password hash must be a hexadecimal string.',
      });
      return;
    }
    if (cleanIgneous && !isValidIgneous(cleanIgneous)) {
      setFeedback({
        tone: 'destructive',
        message: `Refused to save "${cleanIgneous}".`,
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
        message: 'Saved. Reloading...',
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
      message: 'Copied session JSON to clipboard.',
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
        message: 'Restored saved session. Reloading...',
      });
      window.setTimeout(() => location.reload(), 250);
    } finally {
      setSubmitting(false);
    }
  }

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
      <Card className="w-full max-w-[380px] bg-card/98">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between gap-2">
            <div>
              <CardTitle id="eh-auth-title">Sign in to ExHentai</CardTitle>
              <CardDescription className="mt-1">
                {diagnostic.summary}
              </CardDescription>
            </div>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Close dialog"
              onClick={handleDismiss}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>

        <CardContent className="space-y-3.5 pb-5">
          {/* Primary simple login flow */}
          <form onSubmit={handleLoginSubmit} className="space-y-3">
            <div className="space-y-1.5">
              <Label htmlFor="eh-username">Username</Label>
              <Input
                id="eh-username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Your username"
                autoComplete="username"
                autoFocus
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="eh-password">Password</Label>
              <Input
                id="eh-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Your password"
                autoComplete="current-password"
              />
            </div>

            <Button type="submit" className="w-full" disabled={submitting}>
              {submitting ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <LogIn className="h-4 w-4" />
              )}
              Sign in
            </Button>
          </form>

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

          {/* Browser fallback when captcha/Cloudflare blocks direct POST */}
          <div className="flex items-center justify-between gap-2 pt-0.5">
            <Button
              variant={suggestBrowserLogin ? 'secondary' : 'ghost'}
              size="sm"
              className="px-2 text-xs text-muted-foreground hover:text-foreground"
              onClick={handleContinueInBrowser}
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Use browser sign-in
            </Button>

            <Button
              variant="ghost"
              size="sm"
              className="px-2 text-xs text-muted-foreground hover:text-foreground"
              onClick={() => setShowAdvanced((v) => !v)}
            >
              Расширенные настройки
              {showAdvanced ? (
                <ChevronUp className="h-3.5 w-3.5" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5" />
              )}
            </Button>
          </div>

          {/* Progressive disclosure: technical details stay hidden by default */}
          {showAdvanced && (
            <div className="space-y-3 border-t border-border pt-3.5">
              <div className="space-y-1.5">
                <Label htmlFor="eh-bulk">Import session (string or JSON)</Label>
                <Textarea
                  id="eh-bulk"
                  value={bulkInput}
                  onChange={(e) => handleBulkChange(e.target.value)}
                  placeholder="Paste cookie string or Cookie-Editor JSON"
                  className="min-h-[60px] font-mono text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <Label htmlFor="eh-member-id">Member ID</Label>
                  <Input
                    id="eh-member-id"
                    value={memberId}
                    onChange={(e) => setMemberId(e.target.value)}
                    className="h-8 font-mono text-xs"
                    autoComplete="off"
                  />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="eh-igneous">Access token</Label>
                  <Input
                    id="eh-igneous"
                    value={igneous}
                    onChange={(e) => setIgneous(e.target.value)}
                    className="h-8 font-mono text-xs"
                    autoComplete="off"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <Label htmlFor="eh-pass-hash">Password hash</Label>
                <Input
                  id="eh-pass-hash"
                  value={passHash}
                  onChange={(e) => setPassHash(e.target.value)}
                  className="h-8 font-mono text-xs"
                  autoComplete="off"
                />
              </div>

              <div className="space-y-2 rounded-lg border border-border bg-background/40 p-2.5">
                <div className="flex items-center justify-between gap-3">
                  <Label
                    htmlFor="eh-auto-open"
                    className="cursor-pointer font-normal text-muted-foreground"
                  >
                    Prompt automatically when signed out
                  </Label>
                  <Switch
                    id="eh-auto-open"
                    checked={autoOpenOnFail}
                    onCheckedChange={setAutoOpenOnFail}
                  />
                </div>
                <div className="flex items-center justify-between gap-3">
                  <Label
                    htmlFor="eh-auto-reload"
                    className="cursor-pointer font-normal text-muted-foreground"
                  >
                    Reload once after auto-restore
                  </Label>
                  <Switch
                    id="eh-auto-reload"
                    checked={autoReload}
                    onCheckedChange={setAutoReload}
                  />
                </div>
                <div className="flex items-center justify-between gap-3">
                  <Label
                    htmlFor="eh-auto-sync"
                    className="cursor-pointer font-normal text-muted-foreground"
                  >
                    Sync session from E-Hentai
                  </Label>
                  <Switch
                    id="eh-auto-sync"
                    checked={autoSyncEH}
                    onCheckedChange={setAutoSyncEH}
                  />
                </div>
              </div>

              <div className="flex items-center justify-between gap-2">
                <Button variant="outline" size="sm" onClick={handleCopyJson}>
                  <ClipboardCopy className="h-3.5 w-3.5" />
                  Copy JSON
                </Button>
                <div className="flex items-center gap-1.5">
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
                    onClick={handleSaveAdvanced}
                  >
                    Save
                  </Button>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
