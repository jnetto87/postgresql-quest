import { useState } from 'react';
import { Cloud, CloudOff, X, Loader2, Check } from 'lucide-react';
import './SyncPanel.css';
import { getSavedPin, savePin, clearPin, isCloudConfigured } from '../sync/cloudSync.js';

export default function SyncPanel({ open, onClose, syncStatus, linkPin }) {
  const [pinInput, setPinInput] = useState(getSavedPin());
  const [linking, setLinking] = useState(false);

  if (!open) return null;

  const currentPin = getSavedPin();
  const cloudReady = isCloudConfigured();

  async function handleLink() {
    if (!pinInput.trim()) return;
    setLinking(true);
    savePin(pinInput.trim());
    await linkPin(pinInput.trim());
    setLinking(false);
  }

  function handleUnlink() {
    clearPin();
    setPinInput('');
    linkPin('');
  }

  return (
    <div className="sync-overlay" onClick={onClose}>
      <div className="sync-panel" onClick={(e) => e.stopPropagation()}>
        <div className="sync-panel-header">
          <h3>Sincronização entre dispositivos</h3>
          <button className="icon-btn" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        {!cloudReady && (
          <p className="sync-hint">
            A nuvem ainda não está configurada neste deploy (faltam as variáveis <code>VITE_SUPABASE_URL</code> e{' '}
            <code>VITE_SUPABASE_ANON_KEY</code>). Veja o README pra configurar — até lá, seu progresso fica só
            neste aparelho.
          </p>
        )}

        {cloudReady && (
          <>
            <p className="sync-hint">
              Escolha um código pessoal (um "PIN", pode ser qualquer texto). Use o mesmo código em todos os
              aparelhos onde quiser continuar o estudo de onde parou. Guarde esse código só com você — quem o
              tiver consegue ler e alterar esse progresso.
            </p>

            <input
              className="sync-pin-input"
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value)}
              placeholder="ex: zeca-postgres-2026"
            />

            <div className="sync-actions">
              <button className="btn btn-primary" onClick={handleLink} disabled={linking || !pinInput.trim()}>
                {linking ? <Loader2 size={16} className="spin-icon" /> : <Cloud size={16} />}
                {currentPin === pinInput.trim() && currentPin ? 'Sincronizar agora' : 'Vincular este código'}
              </button>
              {currentPin && (
                <button className="btn btn-ghost" onClick={handleUnlink}>
                  <CloudOff size={16} /> Desvincular (ficar só local)
                </button>
              )}
            </div>

            <div className="sync-status-line">
              {syncStatus === 'syncing' && (
                <>
                  <Loader2 size={14} className="spin-icon" /> Sincronizando...
                </>
              )}
              {syncStatus === 'synced' && (
                <>
                  <Check size={14} /> Sincronizado
                </>
              )}
              {syncStatus === 'error' && <>Não foi possível sincronizar agora. Seu progresso continua salvo localmente.</>}
              {syncStatus === 'idle' && !currentPin && <>Nenhum código vinculado — progresso só neste aparelho.</>}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
