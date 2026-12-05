'use client';

import { useEffect, useState } from 'react';
import { useFormState } from 'react-dom';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import type { Stallion } from '@/lib/types';
import { saveStallion } from '@/actions/team';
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

export default function StallionForm({ stallion }: { stallion?: Stallion }) {
  const [state, action] = useFormState(saveStallion, { ok: false, message: '' });
  const router = useRouter();
  // Po udanym zapisie przechodzimy do edycji tego wpisu (z komunikatem),
  // zamiast polegać na redirect() w akcji serwera (ten dawał 404 na CF).
  useEffect(() => {
    if (state.ok && state.id) router.push(`/admin/stanowka/${state.id}?zapisano=1`);
  }, [state, router]);
  const [image, setImage] = useState({ url: stallion?.image.url ?? '', alt: stallion?.image.alt ?? '' });
  const [tr, setTr] = useState<TrState>(() => trFromRow(stallion?.translations));
  const [gallery, setGallery] = useState<ImageRow[]>(
    stallion?.gallery.map((g) => ({ url: g.url, alt: g.alt ?? '', caption: g.caption ?? '' })) ?? []
  );
  const [videos, setVideos] = useState<VidRow[]>(
    stallion?.videos.map((v) => ({ youtube_id: v.youtube_id, input: v.youtube_id, title: v.title ?? '', publish: v.publish })) ?? []
  );
  const [pedImage, setPedImage] = useState({ url: stallion?.pedigree?.image_url ?? '', alt: stallion?.pedigree?.image_alt ?? '' });

  const updateVideoInput = (i: number, input: string) => {
    const id = extractYouTubeId(input) ?? '';
    setVideos(videos.map((r, k) => (k === i ? { ...r, input, youtube_id: id } : r)));
  };

  return (
    <form action={action} className="space-y-6 pb-24">
      {stallion?.id && <input type="hidden" name="id" value={stallion.id} />}
      <input type="hidden" name="image_url" value={image.url} />
      <input type="hidden" name="image_alt" value={image.alt} />
      <input type="hidden" name="pedigree_image_url" value={pedImage.url} />
      <input type="hidden" name="pedigree_image_alt" value={pedImage.alt} />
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
            <L label="Imię ogiera *">
              <input
                name="name"
                required
                defaultValue={stallion?.name}
                className={inputCls}
              />
            </L>
            <L label="Pełna nazwa rodowodowa">
              <input name="full_name" defaultValue={stallion?.full_name ?? ''} placeholder="np. Wicher (SP)" className={inputCls} />
              <span className="mt-1 block text-[0.72rem] text-charcoal/50">Pełna nazwa z księgi stadnej — widoczna w profilu ogiera.</span>
            </L>
            <div className="grid gap-4 sm:grid-cols-3">
              <L label="Rasa">
                <input name="breed" defaultValue={stallion?.breed ?? ''} className={inputCls} />
              </L>
              <L label="Rok urodzenia">
                <input name="birth_year" type="number" defaultValue={stallion?.birth_year ?? ''} className={inputCls} />
              </L>
              <L label="Maść">
                <input name="color" defaultValue={stallion?.color ?? ''} className={inputCls} />
              </L>
            </div>
            <L label="Wzrost (cm)">
              <input
                name="height_cm"
                type="number"
                defaultValue={stallion?.height_cm ?? ''}
                placeholder="np. 171"
                className={inputCls}
              />
              <span className="mt-1 block text-[0.72rem] text-charcoal/50">Wzrost w kłębie, w centymetrach.</span>
            </L>
            <L label="Opis">
              <textarea name="description" rows={5} defaultValue={stallion?.description ?? ''} className={inputCls} />
            </L>
            <div className="rounded-2xl border border-navy/12 bg-cream/60 p-4">
              <span className="block text-[0.7rem] uppercase tracking-wide2 text-charcoal/60">Osiągnięcia — oś czasu</span>
              <div className="mt-3"><AchievementsEditor initial={stallion?.achievements} /></div>
            </div>
          </Section>

          <Section title="Rodowód">
            <div className="grid gap-4 sm:grid-cols-2">
              <L label="Ojciec">
                <input name="sire" defaultValue={stallion?.pedigree?.sire ?? ''} className={inputCls} />
              </L>
              <L label="Matka">
                <input name="dam" defaultValue={stallion?.pedigree?.dam ?? ''} className={inputCls} />
              </L>
              <L label="Ojciec matki">
                <input name="damsire" defaultValue={stallion?.pedigree?.damsire ?? ''} className={inputCls} />
              </L>
              <L label="Linia ojca">
                <input name="sire_line" defaultValue={stallion?.pedigree?.sire_line ?? ''} className={inputCls} />
              </L>
              <L label="Linia matki">
                <input name="dam_line" defaultValue={stallion?.pedigree?.dam_line ?? ''} className={inputCls} />
              </L>
            </div>
            <L label="Uwagi hodowlane">
              <textarea name="pedigree_notes" rows={2} defaultValue={stallion?.pedigree?.notes ?? ''} className={inputCls} />
            </L>
            <SingleImageField
              label="Zdjęcie drzewa genealogicznego"
              url={pedImage.url}
              alt={pedImage.alt}
              onUrlChange={(url) => setPedImage((c) => ({ ...c, url }))}
              onAltChange={(alt) => setPedImage((c) => ({ ...c, alt }))}
              folder={`stallions/nowy/rodowod`}
            />
          </Section>

          <Section title="Stanówka — oferta krycia">
            <L label="Cena krycia (tekst)">
              <input name="covering_price" defaultValue={stallion?.covering_price ?? ''} placeholder="np. 1 800 zł + VAT" className={inputCls} />
            </L>
            <div className="grid gap-4 sm:grid-cols-2">
              <L label="Nasienie">
                <input name="semen" defaultValue={stallion?.semen ?? ''} placeholder="np. świeże i mrożone" className={inputCls} />
              </L>
              <L label="Sezon">
                <input name="season" defaultValue={stallion?.season ?? ''} placeholder="np. luty – lipiec" className={inputCls} />
              </L>
            </div>
            <L label="Stanowisko (stajnia)">
              <input name="station" defaultValue={stallion?.station ?? ''} className={inputCls} />
            </L>
          </Section>

          <Section title="Zdjęcie główne">
            <SingleImageField
              label="Zdjęcie ogiera"
              url={image.url}
              alt={image.alt}
              onUrlChange={(url) => setImage((c) => ({ ...c, url }))}
              onAltChange={(alt) => setImage((c) => ({ ...c, alt }))}
              folder={`stallions/nowy`}
            />
          </Section>

          <Section title="Zdjęcia">
            <p className="text-[0.8rem] text-charcoal/60">
              Dodatkowe zdjęcia ogiera. Pierwsze zdjęcie na liście jest zdjęciem głównym galerii.
            </p>
            <ImageUploader images={gallery} onChange={setGallery} folder={`stallions/nowy`} />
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
                    <L label="Tytuł">
                      <input
                        value={v.title}
                        onChange={(e) => setVideos(videos.map((r, k) => (k === i ? { ...r, title: e.target.value } : r)))}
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
                <select name="publish" defaultValue={stallion?.publish ?? 'szkic'} className={inputCls}>
                  <option value="szkic">Szkic (ukryty)</option>
                  <option value="opublikowany">Opublikowany</option>
                  <option value="ukryty">Ukryty</option>
                </select>
              </L>
              <label className="flex items-center gap-2.5 text-sm text-charcoal/80">
                <input type="checkbox" name="featured" defaultChecked={stallion?.featured ?? false} className="h-4 w-4 accent-forest" />
                Wyróżniony na stronie
              </label>
              <L label="Kolejność (pozycja)">
                <input name="position" type="number" defaultValue={stallion?.position ?? 0} className={inputCls} />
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
                { key: 'description', label: 'Opis', multiline: true },
                { key: 'achievements', label: 'Osiągnięcia', multiline: true },
                { key: 'covering_price', label: 'Cena krycia' },
                { key: 'semen', label: 'Nasienie' },
                { key: 'season', label: 'Sezon' },
                { key: 'station', label: 'Stanowisko' },
              ]}
            />
          </Section>

            <div className="flex flex-col gap-3">
              <SubmitButton label={stallion ? 'Zapisz zmiany' : 'Dodaj ogiera'} />
              <Link href="/admin/stanowka" className="btn-ghost text-center">Anuluj</Link>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}
