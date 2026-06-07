// dayIndex: 0=Sun, 1=Mon, 2=Tue, 3=Wed, 4=Thu, 5=Fri, 6=Sat

export const DAYS = ['Duminică', 'Luni', 'Marți', 'Miercuri', 'Joi', 'Vineri', 'Sâmbătă']
export const DAYS_SHORT = ['Dum', 'Lun', 'Mar', 'Mie', 'Joi', 'Vin', 'Sâm']

// ─────────────────────────────────────────────
// MORNING — same every day
// Logic: Caffeine 5% ser (sub ochi) SAU eye patches — nu amândouă
// Azelaic Acid 10% dimineața după Vitamina C (compatibil, potențează efectul anti-pigmentare)
// ─────────────────────────────────────────────
const AM_BASE = [
  { id: 'am_wash',    label: 'Spălat pe față',           note: 'Apă rece / cleanser blând' },
  { id: 'am_caf',     label: 'Cafeină 5% ser (sub ochi) — SAU eye patches cofeină', note: 'Serul se absoarbe mai bine. Patches dacă ai timp de 10-15 min în plus.' },
  { id: 'am_vitc',    label: 'Ser Vitamina C 20%',       note: 'Pe toată fața, lasă 3–5 min să se absoarbă' },
  { id: 'am_azel',    label: 'Azelaic Acid 10%',         note: 'Peste Vitamina C — potențează anti-pigmentare, calmant' },
  { id: 'am_nia',     label: 'Niacinamide 10%',          note: 'Reglează sebum, uniformizează ton' },
  { id: 'am_ha',      label: 'Hyaluronic Acid 5%',       note: 'Pe față ușor umedă pentru efect maxim' },
  { id: 'am_cera',    label: 'Ceramide Moisturizing Cream', note: 'Sigilează totul' },
  { id: 'am_spf',     label: 'SPF 50',                   note: 'Ultimul pas — obligatoriu dacă ieși afară' },
]

// ─────────────────────────────────────────────
// EVENING routines
// ─────────────────────────────────────────────

// Luni + Joi — Glycolic Acid (fără retinal, fără azelaic peste acid)
const PM_GLYCOLIC = [
  { id: 'pm_wash',  label: 'Dublu curățare',         note: 'Micellar/ulei → cleanser' },
  { id: 'pm_gly',   label: 'Glycolic Acid 20%',      note: 'Pe față uscată! 5–10 min, apoi clătești' },
  { id: 'pm_cica',  label: 'Cicaplast Baume B5+',    note: 'Calmează post-acid — NU retinal în seara asta' },
]

// Marți + Miercuri — Retinal sandwich
const PM_RETINAL = [
  { id: 'pm_wash',  label: 'Dublu curățare',         note: 'Micellar/ulei → cleanser' },
  { id: 'pm_nia',   label: 'Niacinamide 10%',        note: 'Reduce iritația retinalului — pune-l primul' },
  { id: 'pm_ha',    label: 'Hyaluronic Acid 5%',     note: 'Sandwich — primul strat umed' },
  { id: 'pm_ret',   label: 'Retinal',                note: 'Sandwich method — aplică peste HA' },
  { id: 'pm_cera',  label: 'Ceramide Cream',         note: 'Închide sandwich-ul, barieră nocturnă' },
]

// Joi seara — Glycolic + Azelaic a doua zi dimineață face treabă, deci seara doar Glycolic
// (identic cu Luni)

// Vineri — Retinal + tratament complet (seara de boost)
const PM_FRIDAY = [
  { id: 'pm_wash',  label: 'Dublu curățare',                   note: '' },
  { id: 'pm_nia',   label: 'Niacinamide 10%',                  note: '' },
  { id: 'pm_azel',  label: 'Azelaic Acid 10%',                 note: 'Vineri seara e ok — pielea nu e post-acid' },
  { id: 'pm_ha',    label: 'Hyaluronic Acid 5%',               note: 'Sandwich — primul strat' },
  { id: 'pm_ret',   label: 'Retinal',                          note: 'Sandwich method' },
  { id: 'pm_cera',  label: 'Ceramide Cream + capsulă PDRM',   note: 'Ideal vineri — ai weekend să se vadă efectul' },
  { id: 'pm_mask',  label: 'Sheet mask HA / colagen',          note: 'Opțional, 20 min — nu clătești' },
]

// Sâmbătă — Derma Stamp (imediat după)
const PM_DERMA_NIGHT = [
  { id: 'pm_wash',  label: 'Clătire cu apă rece / ser fiziologic', note: 'NU cleanser — pielea e sensibilă post-needling' },
  { id: 'pm_ha',    label: 'Hyaluronic Acid 5%',                   note: 'Canalele deschise absorb HA maxim — asta vrei' },
  { id: 'pm_cica',  label: 'Cicaplast Baume B5+',                  note: 'Gros, nu subțire. Calmează + sigilează. Nimic altceva.' },
]

// Duminică — Recovery post-Derma Stamp (48h fereastră activi)
const PM_POST_DERMA = [
  { id: 'pm_wash',  label: 'Cleanser blând',       note: 'Apă caldă, nu fierbinte' },
  { id: 'pm_nia',   label: 'Niacinamide 10%',      note: 'Calmant, anti-inflamator — singurul activ permis acum' },
  { id: 'pm_ha',    label: 'Hyaluronic Acid 5%',   note: '' },
  { id: 'pm_cera',  label: 'Ceramide Cream',       note: '' },
  { id: 'pm_mask',  label: 'Mască colagen (sheet mask)', note: '20 min — nu clătești. Ziua de recuperare totală.' },
]

// ─────────────────────────────────────────────
// EXPORT
// 0=Sun, 1=Mon, 2=Tue, 3=Wed, 4=Thu, 5=Fri, 6=Sat
// ─────────────────────────────────────────────
export const ROUTINES = {
  0: {
    label: 'Duminică',
    tag: 'Post Derma Stamp',
    tagColor: 'pm',
    am: AM_BASE,
    pm: PM_POST_DERMA,
    pmLabel: 'Recovery',
    note: '48h fereastră fără activi agresivi. Fără Glycolic, Retinal, Vitamina C. Niacinamide + HA + Ceramide + Mască.',
  },
  1: {
    label: 'Luni',
    tag: 'Glycolic Acid',
    tagColor: 'am',
    am: AM_BASE,
    pm: PM_GLYCOLIC,
    pmLabel: 'Exfoliant',
    note: 'Seara: exfoliant chimic. Cicaplast înlocuiește retinalul. Azelaic Acid dimineața face pereche bună cu Glycolic de ieri.',
  },
  2: {
    label: 'Marți',
    tag: 'Retinal',
    tagColor: 'pm',
    am: AM_BASE,
    pm: PM_RETINAL,
    pmLabel: 'Retinal',
    note: 'Metoda sandwich (HA → retinal → cremă) reduce iritația. Pielea e fresh după acidul de luni.',
  },
  3: {
    label: 'Miercuri',
    tag: 'Retinal',
    tagColor: 'pm',
    am: AM_BASE,
    pm: PM_RETINAL,
    pmLabel: 'Retinal',
    note: 'Dacă pielea e sensibilă după marți, înlocuiești retinalul cu Cicaplast și sari o noapte.',
  },
  4: {
    label: 'Joi',
    tag: 'Glycolic Acid',
    tagColor: 'am',
    am: AM_BASE,
    pm: PM_GLYCOLIC,
    pmLabel: 'Exfoliant',
    note: 'A doua zi de Glycolic. Ritm Luni + Joi = exfoliere optimă fără over-exfoliere.',
  },
  5: {
    label: 'Vineri',
    tag: 'Retinal + Treat',
    tagColor: 'success',
    am: AM_BASE,
    pm: PM_FRIDAY,
    pmLabel: 'Tratament complet',
    note: 'Seara de tratament intens. Azelaic + Retinal + PDRM + mască. Ai 2 zile weekend să se vadă efectul.',
  },
  6: {
    label: 'Sâmbătă',
    tag: 'Derma Stamp',
    tagColor: 'derma',
    am: AM_BASE,
    pm: PM_DERMA_NIGHT,
    pmLabel: 'Post-Derma',
    note: 'Post Derma Stamp: DOAR HA + Cicaplast. Fără acid, fără retinal, fără vitamina C în seara asta.',
  },
}
