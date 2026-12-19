import { useState, useEffect } from 'react';
import { X, RotateCcw, Check, Upload } from 'lucide-react';
import { DEFAULT_SITE_CONFIG, type JanaSiteConfig } from '../data/siteConfig';

interface ConfigDrawerProps {
  open: boolean;
  config: JanaSiteConfig;
  onClose: () => void;
  onSave: (next: JanaSiteConfig) => void;
}

type TabKey = 'perfil' | 'links' | 'servicos' | 'producoes' | 'local';

export function ConfigDrawer({ open, config, onClose, onSave }: ConfigDrawerProps) {
  const [draft, setDraft] = useState<JanaSiteConfig>(config);
  const [tab, setTab] = useState<TabKey>('perfil');
  const [savedFeedback, setSavedFeedback] = useState(false);

  useEffect(() => {
    if (open) {
      setDraft(config);
      setSavedFeedback(false);
    }
  }, [open, config]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSave = () => {
    onSave(draft);
    setSavedFeedback(true);
    window.setTimeout(() => {
      setSavedFeedback(false);
      onClose();
    }, 450);
  };

  const handleReset = () => {
    setDraft(DEFAULT_SITE_CONFIG);
  };

  const handleUploadProductionCover = (idx: number, file: File | undefined) => {
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxWidth = 640;
        const scale = Math.min(1, maxWidth / img.width);
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.78);
        setDraft((prev) => {
          const next = [...prev.productions];
          next[idx] = { ...next[idx], imageUrl: dataUrl };
          return { ...prev, productions: next };
        });
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const inputCls =
    'w-full rounded-xl border border-[#C9A45C]/20 bg-[#0A0908] px-3.5 py-2.5 text-sm text-[#F5F1E8] placeholder-[#6E675C] focus:border-[#C9A45C]/70 focus:outline-none';
  const labelCls = 'mb-1.5 block text-xs font-medium text-[#C9A45C]';

  const tabs: { key: TabKey; label: string }[] = [
    { key: 'perfil', label: 'Perfil' },
    { key: 'links', label: 'Destaques' },
    { key: 'servicos', label: 'Serviços' },
    { key: 'producoes', label: 'Produções' },
    { key: 'local', label: 'Local' },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 backdrop-blur-sm sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Configurar conteúdo da página"
      onClick={onClose}
    >
      <div
        className="flex max-h-[88vh] w-full max-w-[460px] flex-col overflow-hidden rounded-t-3xl border border-[#C9A45C]/25 bg-[#100F0D] shadow-2xl sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#C9A45C]/15 px-5 py-4">
          <div>
            <h2 className="font-serif text-xl font-medium text-[#F5F1E8]">Configurar página</h2>
            <p className="text-xs text-[#9E9689]">Alterações salvas localmente neste navegador</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C9A45C]/20 text-[#C9A45C] transition-colors hover:border-[#C9A45C]/50 hover:bg-[#C9A45C]/10"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Section Tabs */}
        <div className="no-scrollbar flex gap-1.5 overflow-x-auto border-b border-[#C9A45C]/10 px-5 py-3">
          {tabs.map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => setTab(t.key)}
              className={`shrink-0 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                tab === t.key
                  ? 'gold-surface text-[#0A0908]'
                  : 'border border-[#C9A45C]/20 text-[#CFC6B8] hover:border-[#C9A45C]/45'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Scrollable Fields */}
        <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5">
          {tab === 'perfil' && (
            <>
              <div>
                <label className={labelCls}>URL da foto circular da maquiadora</label>
                <input
                  type="url"
                  value={draft.profilePhotoUrl}
                  onChange={(e) => setDraft({ ...draft, profilePhotoUrl: e.target.value })}
                  placeholder="https://... (deixe vazio para o frame padrão)"
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Frase de apresentação</label>
                <textarea
                  rows={3}
                  value={draft.tagline}
                  onChange={(e) => setDraft({ ...draft, tagline: e.target.value })}
                  className={inputCls}
                />
              </div>
              <div className="space-y-3 pt-1">
                <p className="text-xs font-medium text-[#E7CC8F]">Botões de categorias</p>
                {draft.categories.map((cat, idx) => (
                  <div key={cat.id} className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={cat.label}
                      placeholder={`Categoria ${idx + 1}`}
                      onChange={(e) => {
                        const next = [...draft.categories];
                        next[idx] = { ...next[idx], label: e.target.value };
                        setDraft({ ...draft, categories: next });
                      }}
                      className={inputCls}
                    />
                    <input
                      type="text"
                      value={cat.href}
                      placeholder="#servicos ou https://..."
                      onChange={(e) => {
                        const next = [...draft.categories];
                        next[idx] = { ...next[idx], href: e.target.value };
                        setDraft({ ...draft, categories: next });
                      }}
                      className={inputCls}
                    />
                  </div>
                ))}
              </div>
            </>
          )}

          {tab === 'links' && (
            <div className="space-y-4">
              {draft.highlights.map((card, idx) => (
                <div key={card.id} className="space-y-2.5 rounded-2xl border border-[#C9A45C]/15 bg-[#0A0908]/60 p-3.5">
                  <p className="text-xs font-medium text-[#E7CC8F]">Card {idx + 1}</p>
                  <input
                    type="text"
                    value={card.title}
                    placeholder="Título principal"
                    onChange={(e) => {
                      const next = [...draft.highlights];
                      next[idx] = { ...next[idx], title: e.target.value };
                      setDraft({ ...draft, highlights: next });
                    }}
                    className={inputCls}
                  />
                  <input
                    type="text"
                    value={card.description}
                    placeholder="Descrição secundária"
                    onChange={(e) => {
                      const next = [...draft.highlights];
                      next[idx] = { ...next[idx], description: e.target.value };
                      setDraft({ ...draft, highlights: next });
                    }}
                    className={inputCls}
                  />
                  <input
                    type="text"
                    value={card.href}
                    placeholder="Destino (#secao ou https://...)"
                    onChange={(e) => {
                      const next = [...draft.highlights];
                      next[idx] = {
                        ...next[idx],
                        href: e.target.value,
                        external: e.target.value.startsWith('http'),
                      };
                      setDraft({ ...draft, highlights: next });
                    }}
                    className={inputCls}
                  />
                </div>
              ))}
            </div>
          )}

          {tab === 'servicos' && (
            <div className="space-y-3">
              <p className="text-xs text-[#9E9689]">
                Edite os nomes e valores dos serviços unitários e combos promocionais.
              </p>
              {draft.services.map((srv, idx) => (
                <div key={srv.id} className="grid grid-cols-[1fr_110px] gap-2">
                  <input
                    type="text"
                    value={srv.label}
                    placeholder={`Serviço ${idx + 1}`}
                    onChange={(e) => {
                      const next = [...draft.services];
                      next[idx] = { ...next[idx], label: e.target.value };
                      setDraft({ ...draft, services: next });
                    }}
                    className={inputCls}
                  />
                  <input
                    type="text"
                    value={srv.price ?? ''}
                    placeholder="R$ 0,00"
                    onChange={(e) => {
                      const next = [...draft.services];
                      next[idx] = { ...next[idx], price: e.target.value };
                      setDraft({ ...draft, services: next });
                    }}
                    className={inputCls}
                  />
                </div>
              ))}
            </div>
          )}

          {tab === 'producoes' && (
            <div className="space-y-4">
              <p className="text-xs text-[#9E9689]">
                Cole a URL da capa real e o link da publicação correspondente em @janaramakeup.
              </p>
              {draft.productions.map((prod, idx) => (
                <div key={prod.id} className="space-y-2 rounded-2xl border border-[#C9A45C]/15 bg-[#0A0908]/60 p-3.5">
                  <p className="text-xs font-medium text-[#E7CC8F]">Produção 0{idx + 1}</p>
                  <input
                    type="text"
                    value={prod.label}
                    placeholder="Título curto"
                    onChange={(e) => {
                      const next = [...draft.productions];
                      next[idx] = { ...next[idx], label: e.target.value };
                      setDraft({ ...draft, productions: next });
                    }}
                    className={inputCls}
                  />
                  <div className="flex gap-2">
                    <input
                      type="url"
                      value={prod.imageUrl.startsWith('data:image/') ? '' : prod.imageUrl}
                      placeholder={
                        prod.imageUrl.startsWith('data:image/')
                          ? 'Capa enviada localmente'
                          : 'URL da imagem real'
                      }
                      onChange={(e) => {
                        const next = [...draft.productions];
                        next[idx] = { ...next[idx], imageUrl: e.target.value };
                        setDraft({ ...draft, productions: next });
                      }}
                      className={inputCls}
                    />
                    <label className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border border-[#C9A45C]/30 bg-[#15130F] px-3 text-xs font-medium text-[#E7CC8F] transition-colors hover:border-[#C9A45C]/65">
                      <Upload className="h-3.5 w-3.5" />
                      <span>Capa</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="sr-only"
                        onChange={(e) => {
                          handleUploadProductionCover(idx, e.target.files?.[0]);
                          e.target.value = '';
                        }}
                      />
                    </label>
                  </div>
                  <input
                    type="url"
                    value={prod.permalink}
                    placeholder="https://www.instagram.com/reel/..."
                    onChange={(e) => {
                      const next = [...draft.productions];
                      next[idx] = { ...next[idx], permalink: e.target.value };
                      setDraft({ ...draft, productions: next });
                    }}
                    className={inputCls}
                  />
                </div>
              ))}
            </div>
          )}

          {tab === 'local' && (
            <div className="space-y-4">
              <div>
                <label className={labelCls}>URL da foto real do ambiente</label>
                <input
                  type="url"
                  value={draft.studioPhotoUrl}
                  onChange={(e) => setDraft({ ...draft, studioPhotoUrl: e.target.value })}
                  placeholder="https://..."
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>URL de incorporação do Google Maps (embed)</label>
                <input
                  type="url"
                  value={draft.mapEmbedUrl}
                  onChange={(e) => setDraft({ ...draft, mapEmbedUrl: e.target.value })}
                  placeholder="https://www.google.com/maps/embed?..."
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Endereço completo</label>
                <input
                  type="text"
                  value={draft.address}
                  onChange={(e) => setDraft({ ...draft, address: e.target.value })}
                  placeholder="Rua, número, bairro, cidade - UF"
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Link do botão "Como chegar"</label>
                <input
                  type="url"
                  value={draft.mapsDirectionsUrl}
                  onChange={(e) => setDraft({ ...draft, mapsDirectionsUrl: e.target.value })}
                  placeholder="https://maps.google.com/?q=..."
                  className={inputCls}
                />
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between gap-3 border-t border-[#C9A45C]/15 px-5 py-4">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#C9A45C]/20 px-3.5 text-xs font-medium text-[#CFC6B8] transition-colors hover:border-[#C9A45C]/45 hover:text-[#F5F1E8]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Restaurar
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="gold-surface inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl px-5 text-sm font-semibold text-[#0A0908] transition-transform active:scale-[0.98]"
          >
            {savedFeedback ? (
              <>
                <Check className="h-4 w-4" />
                Salvo
              </>
            ) : (
              'Salvar alterações'
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
