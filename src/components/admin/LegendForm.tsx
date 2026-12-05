'use client';

import { useEffect, useState } from 'react';
import { useFormState } from 'react-dom';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import type { Legend } from '@/lib/types';
import { saveLegend } from '@/actions/team';
import { SubmitButton } from '@/components/site/FormBits';
import TranslationsEditor, { type TrState, trFromRow } from '@/components/admin/TranslationsEditor';
import SingleImageField from '@/components/admin/SingleImageField';
import AchievementsEditor from '@/components/admin/AchievementsEditor';
import ImageUploader, { type ImageRow } from '@/components/admin/ImageUploader';
import VideoEmbed from '@/components/site/VideoEmbed';
import { extractYouTubeId } from '@/lib/youtube';

const inputCls =
  'w-full border border-navy/20 bg-white px-3 py-2.5 text-sm text-navy outline-none focus:border-brass';
const labelCls = 'block text-[0.7rem] uppercase tracking-wide2 text-charcoal/60';

function L({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block space-y-1.5">
      <span className={labelCls}>{label}</span>
      {children}
    </label>
  );
}
function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border border-navy/12 bg-ivory p-6">
      <h2 className="font-display text-xl text-navy">{title}</h2>
      <div className="mt-5 space-y-4">{children}</div>
    </section>
  );
}

type VidRow = { youtube_id: string; input: string; title: string; publish: boolean };

export default function LegendForm({ legend }: { legend?: Legend }) {
  const [state, action] = useFormState(saveLegend, { ok: false, message: '' });
  const router = useRouter();
  // Po udanym zapisie przechodzimy do edycji tego wpisu (z komunikatem),
  // zamiast polegać na redirect() w akcji serwera (ten dawał 404 na CF).
  useEffect(() => {
    if (state.ok && state.id) router.push(`/admin/legendy/${state.id}?zapisano=1`);
  }, [state, router]);
  const [image, setImage] = useState({ url: legend?.image.url ?? '', alt: legend?.image.alt ?? '' });
  const [tr, setTr] = useState<TrState>(() => trFromRow(legend?.translations));
  const [gallery, setGallery] = useState<ImageRow[]>(
    legend?.gallery.map((g) => ({ url: g.url, alt: g.alt ?? '', caption: '' })) ?? []
  );
  const [videos, setVideos] = useState<VidRow[]>(
    (legend?.videos ?? []).map((v) => ({ youtube_id: v.youtube_id, input: v.youtube_id, title: v.title ?? '', publish: v.publish })) ?? []
  );

  const updateVideoInput = (i: number, input: string) => {
    const id = extractYouTubeId(input) ?? '';
    setVideos(videos.map((r, k) => (k === i ? { ...r, input, youtube_id: id } : r)));
  };

  return (
    <form action={action} className="space-y-6 pb-24">
      {legend?.id && <input type="hidden" name="id" value={legend.id} />}
      <input type="hidden" name="image_url" value={image.url} />
      <input type="hidden" name="image_alt" value={image.alt} />
      {gallery.map((img, i) => (
        <span key={i}>
          <input type="hidden" name="gallery_url" value={img.url} />
          <input type="hidden" name="gallery_alt" value={img.alt} />
        </span>
      ))}
      {videos.map((v, i) => (
        <span key={i}>
          <input type="hidden" name="video_id" value={v.youtube_id} />
          <input type="hidden" name="video_title" value={v.title} />
          <input type="hidden" name="video_publish" value={v.publish ? 'true' : 'false'} />
        </span>
      ))}

      <input type="hidden" name="translations_json" value={JSON.stringify(tr)} />

      {state.message && (
        <p className={`border px-4 py-3 text-sm ${state.ok ? 'border-forest/40 bg-forest/5 text-forest' : 'border-red-300 bg-red-50 text-red-700'}`}>
          {state.message}
        </p>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Section title="Podstawowe informacje">
            <L label="Imię konia *">
              <input
                name="name"
                required
                defaultValue={legend?.name}
                className={inputCls}
              />
            </L>
            <div className="grid gap-4 sm:grid-cols-3">
              <L label="Rasa">
                <input name="breed" defaultValue={legend?.breed ?? ''} className={inputCls} />
              </L>
              <L label="Rok urodzenia">
                <input name="birth_year" type="number" defaultValue={legend?.birth_year ?? ''} className={inputCls} />
              </L>
              <L label="Maść">
                <input name="color" defaultValue={legend?.color ?? ''} className={inputCls} />
              </L>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <L label="Lata w stajni">
                <input name="years_at_stable" defaultValue={legend?.years_at_stable ?? ''} className={inputCls} />
              </L>
              <L label="Gdzie dziś">
                <input name="where_now" defaultValue={legend?.where_now ?? ''} className={inputCls} />
              </L>
            </div>
            <div className="rounded-2xl border border-navy/12 bg-cream/60 p-4">
              <span className="block text-[0.7rem] uppercase tracking-wide2 text-charcoal/60">Osiągnięcia — oś czasu</span>
              <div className="mt-3"><AchievementsEditor initial={legend?.achievements} /></div>
            </div>
            <L label="Historia (story)">
              <textarea name="story" rows={6} defaultValue={legend?.story ?? ''} className={inputCls} />
            </L>
          </Section>

          <Section title="Zdjęcie główne">
            <SingleImageField
              label="Zdjęcie legendy"
              url={image.url}
              alt={image.alt}
              onUrlChange={(url) => setImage((c) => ({ ...c, url }))}
              onAltChange={(alt) => setImage((c) => ({ ...c, alt }))}
              folder={`legends/nowa`}
            />
          </Section>

          <Section title="Zdjęcia">
            <p className="text-[0.8rem] text-charcoal/60">
              Dodatkowe zdjęcia legendy. Pierwsze zdjęcie na liście jest zdjęciem głównym galerii.
            </p>
            <ImageUploader images={gallery} onChange={setGallery} folder={`legends/nowa`} />
          </Section>

          <Section title="Filmy z YouTube">
            <p className="text-[0.8rem] text-charcoal/60">
              Wklej dowolny link YouTube — ID filmu zostanie rozpoznane automatycznie.
            </p>
            <div className="space-y-4">
              {videos.map((v, i) => (
                <div key={i} className="border border-navy/12 bg-cream p-4">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <L label="Link lub ID filmu *">
                      <input
                        value={v.input}
                        onChange={(e) => updateVideoInput(i, e.target.value)}
                        placeholder="https://youtu.be/..."
                        className={inputCls}
                      />
                      {v.input && !v.youtube_id && (
                        <span className="mt-1 block text-[0.72rem] text-red-600">Nie rozpoznano ID filmu — sprawdź link.</span>
                      )}
                    </L>
                    <L label="Tytuł *">
                      <input
                        value={v.title}
                        onChange={(e) => setVideos(videos.map((r, k) => (k === i ? { ...r, title: e.target.value } : r)))}
                        placeholder="np. Hetman — przejazd konkursowy"
                        className={inputCls}
                      />
                    </L>
                  </div>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                    <label className="flex items-center gap-2 text-sm text-charcoal/80">
                      <input
                        type="checkbox"
                        checked={v.publish}
                        onChange={(e) => setVideos(videos.map((r, k) => (k === i ? { ...r, publish: e.target.checked } : r)))}
                        className="h-4 w-4 accent-forest"
                      />
                      Widoczny publicznie
                    </label>
                    <button type="button" onClick={() => setVideos(videos.filter((_, k) => k !== i))} className="rounded-sm border border-red-300 px-2.5 py-1 text-xs text-red-600 hover:bg-red-50">Usuń</button>
                  </div>
                  {v.youtube_id && (
                    <div className="mt-4 max-w-sm">
                      <VideoEmbed video={{ id: v.youtube_id, youtube_id: v.youtube_id, title: v.title || 'Podgląd', publish: true, position: i }}
                        lang="pl"
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setVideos([...videos, { youtube_id: '', input: '', title: '', publish: true }])}
              className="btn-ghost"
            >
              + Dodaj film
            </button>
          </Section>
        </div>

        <div className="space-y-6">
          <div className="sticky top-6 space-y-6">
            <Section title="Publikacja">
              <L label="Status publikacji">
                <select name="publish" defaultValue={legend?.publish ?? 'szkic'} className={inputCls}>
                  <option value="szkic">Szkic (ukryty)</option>
                  <option value="opublikowany">Opublikowany</option>
                  <option value="ukryty">Ukryty</option>
                </select>
              </L>
              <label className="flex items-center gap-2.5 text-sm text-charcoal/80">
                <input type="checkbox" name="featured" defaultChecked={legend?.featured ?? false} className="h-4 w-4 accent-forest" />
                Wyróżniona na stronie
              </label>
              <L label="Kolejność (pozycja)">
                <input name="position" type="number" defaultValue={legend?.position ?? 0} className={inputCls} />
              </L>
            </Section>

<Section title="Tłumaczenia EN / DE">
            <p className="text-[0.8rem] text-charcoal/60">Które pola przetłumaczyć — resztę strona pokaże po polsku.</p>
            <TranslationsEditor
              value={tr}
              onChange={setTr}
              fields={[
                { key: 'breed', label: 'Rasa' },
                { key: 'color', label: 'Maść' },
                { key: 'years_at_stable', label: 'Lata w stajni' },
                { key: 'where_now', label: 'Gdzie jest dziś' },
                { key: 'achievements', label: 'Osiągnięcia', multiline: true },
                { key: 'story', label: 'Historia', multiline: true },
              ]}
            />
          </Section>

            <div className="flex flex-col gap-3">
              <SubmitButton label={legend ? 'Zapisz zmiany' : 'Dodaj legendę'} />
              <Link href="/admin/legendy" className="btn-ghost text-center">Anuluj</Link>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}
