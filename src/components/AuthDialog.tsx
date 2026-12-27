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
import { getMessages, type LangCode } from '@/lib/i18n';
import type { UpdateInfo } from '@/lib/updater';

interface AuthDialogProps {
  open: boolean;
  initialState: AuthState;
  diagnostic: DiagnosticSnapshot;
  hasWarning: boolean;
  updateInfo: UpdateInfo | null;
  onToggle: () => void;
  onClose: () => void;
  onStateChange: (next: AuthState) => void;
}

type FeedbackState = {
  tone: 'success' | 'destructive' | 'warning';
  message: string;
} | null;

function ToggleRow({
  id,
  label,
  checked,
  onChange,
}: {
  id: string;
  label: string;
  checked: boolean;
  onChange: (next: boolean) => void;
}) {
  return (
    <div className="eh-toggle-row">
      <label htmlFor={id} className="eh-label-muted">
        {label}
      </label>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={checked ? 'eh-switch eh-switch--on' : 'eh-switch'}
      >
        <span
          className={
            checked
              ? 'eh-switch-thumb eh-switch-thumb--on'
              : 'eh-switch-thumb'
          }
        />
      </button>
    </div>
  );
}

export function AuthDialog({
  open,
  initialState,
  diagnostic,
  hasWarning,
  updateInfo,
  onToggle,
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
  const [syncFromExHentai, setSyncFromExHentai] = useState(
    initialState.syncFromExHentai,
  );
  const [autoOpenOnFail, setAutoOpenOnFail] = useState(
    initialState.autoOpenOnFail,
  );
  const [lang, setLang] = useState<LangCode>(initialState.lang || 'auto');

  const [feedback, setFeedback] = useState<FeedbackState>(null);
  const [suggestBrowserLogin, setSuggestBrowserLogin] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const t = getMessages(lang);

  useEffect(() => {
    setMemberId(initialState.ipb_member_id);
    setPassHash(initialState.ipb_pass_hash);
    setIgneous(initialState.igneous);
    setAutoReload(initialState.autoReload);
    setAutoSyncEH(initialState.autoSyncEH);
    setSyncFromExHentai(initialState.syncFromExHentai);
    setAutoOpenOnFail(initialState.autoOpenOnFail);
    setLang(initialState.lang || 'auto');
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

  function localizeSummary(reason: DiagnosticSnapshot['reason']): string {
    switch (reason) {
      case 'sad_panda':
        return t.statusExpired;
      case 'missing_credentials':
      case 'unauthenticated_page':
        return t.statusNeedLogin;
      case 'igneous_mystery':
        return t.statusTokenRejected;
      case 'missing_igneous':
        return t.statusNoToken;
      default:
        return t.statusManual;
    }
  }

  function handleDismiss() {
    sessionStorage.setItem(DISMISS_FLAG_KEY, '1');
    onClose();
  }

  function handleLangChange(nextLang: LangCode) {
    setLang(nextLang);
    const saved = saveState({ lang: nextLang });
    onStateChange(saved);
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
          message: result.igneousFound ? t.msgDone : t.msgDoneNoToken,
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
          message: `${t.msgRejectedToken}: "${parsed.igneous}"`,
        });
        return;
      }
    }

    if (filled > 0) {
      setFeedback({
        tone: 'success',
        message: `${t.msgImported}: ${filled}`,
      });
    }
  }

  async function handleSaveAdvanced() {
    const cleanId = memberId.trim();
    const cleanHash = passHash.trim();
    const cleanIgneous = igneous.trim();

    if (cleanId && !isValidMemberId(cleanId)) {
      setFeedback({ tone: 'destructive', message: t.msgBadId });
      return;
    }
    if (cleanHash && !isValidPassHash(cleanHash)) {
      setFeedback({ tone: 'destructive', message: t.msgBadHash });
      return;
    }
    if (cleanIgneous && !isValidIgneous(cleanIgneous)) {
      setFeedback({
        tone: 'destructive',
        message: `${t.msgBadIgneous}: "${cleanIgneous}"`,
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
        syncFromExHentai,
        autoOpenOnFail,
        lang,
      });
      onStateChange(next);
      await applySavedCookies(next);
      sessionStorage.removeItem(RELOAD_FLAG_KEY);
      sessionStorage.removeItem(DISMISS_FLAG_KEY);
      setFeedback({ tone: 'success', message: t.msgSaved });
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
    setFeedback({ tone: 'success', message: t.msgCopied });
  }

  async function handleRestoreOnly() {
    setSubmitting(true);
    try {
      await applySavedCookies(initialState);
      sessionStorage.removeItem(RELOAD_FLAG_KEY);
      sessionStorage.removeItem(DISMISS_FLAG_KEY);
      setFeedback({ tone: 'success', message: t.msgRestored });
      window.setTimeout(() => location.reload(), 250);
    } finally {
      setSubmitting(false);
    }
  }

  const alertClass = feedback ? `eh-alert-${feedback.tone}` : '';

  return (
    <div className="eh-dock">
      {open && (
        <section
          className="eh-popover"
          role="dialog"
          aria-modal="false"
          aria-labelledby="eh-auth-title"
        >
          <header className="eh-header">
            <div>
              <h2 id="eh-auth-title" className="eh-title">
                {t.title}
              </h2>
              <p className="eh-subtitle">
                {localizeSummary(diagnostic.reason)}
              </p>
            </div>
            <button
              type="button"
              className="eh-btn-icon"
              aria-label={t.close}
              onClick={handleDismiss}
            >
              <X className="eh-icon-sm" />
            </button>
          </header>

          <div className="eh-body">
            {!hasWarning && (
              <div role="alert" className="eh-alert-warning">
                <AlertTriangle className="eh-icon-xs" />
                <span>{t.alreadySignedInWarn}</span>
              </div>
            )}

            <form onSubmit={handleLoginSubmit} className="eh-form">
              <div className="eh-field">
                <label htmlFor="eh-username" className="eh-label">
                  {t.login}
                </label>
                <input
                  id="eh-username"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  autoComplete="username"
                  className="eh-input"
                  autoFocus
                />
              </div>

              <div className="eh-field">
                <label htmlFor="eh-password" className="eh-label">
                  {t.password}
                </label>
                <input
                  id="eh-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  className="eh-input"
                />
              </div>

              <button
                type="submit"
                className="eh-btn-primary eh-btn-full"
                disabled={submitting}
              >
                {submitting ? (
                  <Loader2 className="eh-icon-sm eh-spin" />
                ) : (
                  <LogIn className="eh-icon-sm" />
                )}
                {t.signIn}
              </button>
            </form>

            {feedback && (
              <div role="alert" className={alertClass}>
                {feedback.tone === 'success' ? (
                  <CheckCircle2 className="eh-icon-xs" />
                ) : (
                  <AlertTriangle className="eh-icon-xs" />
                )}
                <span>{feedback.message}</span>
              </div>
            )}

            {updateInfo?.hasUpdate && (
              <div className="eh-alert-warning eh-update-row">
                <span>
                  {t.updateAvailable} v{updateInfo.latestVersion}
                </span>
                <button
                  type="button"
                  className="eh-btn-secondary eh-btn-compact"
                  onClick={() => window.open(updateInfo.downloadUrl, '_blank')}
                >
                  {t.updateBtn}
                </button>
              </div>
            )}

            <div className="eh-links">
              <button
                type="button"
                className={
                  suggestBrowserLogin
                    ? 'eh-btn-secondary eh-btn-compact'
                    : 'eh-btn-ghost eh-btn-compact'
                }
                onClick={handleContinueInBrowser}
              >
                <ExternalLink className="eh-icon-xs" />
                {t.forum}
              </button>

              <button
                type="button"
                className="eh-btn-ghost eh-btn-compact"
                onClick={() => setShowAdvanced((v) => !v)}
              >
                {t.advanced}
                {showAdvanced ? (
                  <ChevronUp className="eh-icon-xs" />
                ) : (
                  <ChevronDown className="eh-icon-xs" />
                )}
              </button>
            </div>

            {showAdvanced && (
              <div className="eh-advanced">
                <div className="eh-field">
                  <label htmlFor="eh-bulk" className="eh-label">
                    {t.importLabel}
                  </label>
                  <textarea
                    id="eh-bulk"
                    value={bulkInput}
                    onChange={(e) => handleBulkChange(e.target.value)}
                    className="eh-textarea"
                  />
                </div>

                <div className="eh-grid-2">
                  <div className="eh-field">
                    <label htmlFor="eh-member-id" className="eh-label">
                      {t.memberId}
                    </label>
                    <input
                      id="eh-member-id"
                      type="text"
                      value={memberId}
                      onChange={(e) => setMemberId(e.target.value)}
                      className="eh-input-mono"
                      autoComplete="off"
                    />
                  </div>
                  <div className="eh-field">
                    <label htmlFor="eh-igneous" className="eh-label">
                      {t.igneous}
                    </label>
                    <input
                      id="eh-igneous"
                      type="text"
                      value={igneous}
                      onChange={(e) => setIgneous(e.target.value)}
                      className="eh-input-mono"
                      autoComplete="off"
                    />
                  </div>
                </div>

                <div className="eh-field">
                  <label htmlFor="eh-pass-hash" className="eh-label">
                    {t.passHash}
                  </label>
                  <input
                    id="eh-pass-hash"
                    type="text"
                    value={passHash}
                    onChange={(e) => setPassHash(e.target.value)}
                    className="eh-input-mono"
                    autoComplete="off"
                  />
                </div>

                <div className="eh-toggle-row">
                  <span className="eh-label-muted">{t.language}</span>
                  <div className="eh-lang-group">
                    {(
                      [
                        ['auto', t.langAuto],
                        ['ru', t.langRu],
                        ['en', t.langEn],
                      ] as const
                    ).map(([code, label]) => (
                      <button
                        key={code}
                        type="button"
                        className={
                          lang === code
                            ? 'eh-lang-btn eh-lang-btn--active'
                            : 'eh-lang-btn'
                        }
                        onClick={() => handleLangChange(code)}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="eh-toggles">
                  <ToggleRow
                    id="eh-auto-open"
                    label={t.autoOpen}
                    checked={autoOpenOnFail}
                    onChange={setAutoOpenOnFail}
                  />
                  <ToggleRow
                    id="eh-auto-reload"
                    label={t.autoReload}
                    checked={autoReload}
                    onChange={setAutoReload}
                  />
                  <ToggleRow
                    id="eh-auto-sync"
                    label={t.syncEH}
                    checked={autoSyncEH}
                    onChange={setAutoSyncEH}
                  />
                  <ToggleRow
                    id="eh-sync-ex"
                    label={t.syncEx}
                    checked={syncFromExHentai}
                    onChange={setSyncFromExHentai}
                  />
                </div>

                <div className="eh-actions">
                  <button
                    type="button"
                    className="eh-btn-outline"
                    onClick={handleCopyJson}
                  >
                    <ClipboardCopy className="eh-icon-xs" />
                    {t.copyJson}
                  </button>
                  <div className="eh-actions-right">
                    {initialState.ipb_member_id && (
                      <button
                        type="button"
                        className="eh-btn-secondary"
                        disabled={submitting}
                        onClick={handleRestoreOnly}
                      >
                        <RefreshCw className="eh-icon-xs" />
                        {t.restore}
                      </button>
                    )}
                    <button
                      type="button"
                      className="eh-btn-primary"
                      disabled={submitting}
                      onClick={handleSaveAdvanced}
                    >
                      {t.save}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      <button
        type="button"
        className={
          hasWarning
            ? 'eh-dot-btn eh-dot-btn--warn'
            : 'eh-dot-btn eh-dot-btn--ok'
        }
        title={hasWarning ? t.dotWarn : t.dotOk}
        aria-expanded={open}
        aria-label={hasWarning ? t.statusNeedLogin : t.dotOk}
        onClick={onToggle}
      />
    </div>
  );
}
