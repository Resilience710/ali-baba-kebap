import { useState } from 'react'
import type { MenuItemDoc, MenuItemInput } from '../../services/menuService'
import type { DietaryType } from '../../data/menuData'

interface Props {
  initialData?: MenuItemDoc
  onSave: (data: MenuItemInput) => Promise<void>
  onCancel: () => void
}

const EMPTY: MenuItemInput = {
  nameEn: '', nameTr: '', descriptionEn: '', descriptionTr: '',
  price: 0, category: 'meze', isChefSpecial: false,
  dietary: null, imageUrl: '', order: 0, isActive: true,
}

const inputClass =
  'w-full bg-charcoal border border-cream/15 text-cream placeholder-cream/25 px-4 py-2.5 text-sm focus:outline-none focus:border-terracotta transition-colors'

export default function MenuItemForm({ initialData, onSave, onCancel }: Props) {
  const [form, setForm] = useState<MenuItemInput>(
    initialData ? { ...initialData } : EMPTY,
  )
  const [saving, setSaving] = useState(false)

  function set<K extends keyof MenuItemInput>(key: K, value: MenuItemInput[K]) {
    setForm(prev => ({ ...prev, [key]: value }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    try {
      await onSave(form)
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="label-sm">İsim (TR)</label>
          <input className={inputClass} value={form.nameTr} onChange={e => set('nameTr', e.target.value)} required />
        </div>
        <div>
          <label className="label-sm">Name (EN)</label>
          <input className={inputClass} value={form.nameEn} onChange={e => set('nameEn', e.target.value)} required />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="label-sm">Açıklama (TR)</label>
          <textarea className={`${inputClass} resize-none`} rows={3} value={form.descriptionTr} onChange={e => set('descriptionTr', e.target.value)} required />
        </div>
        <div>
          <label className="label-sm">Description (EN)</label>
          <textarea className={`${inputClass} resize-none`} rows={3} value={form.descriptionEn} onChange={e => set('descriptionEn', e.target.value)} required />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div>
          <label className="label-sm">Fiyat (₺)</label>
          <input type="number" className={inputClass} value={form.price} onChange={e => set('price', Number(e.target.value))} required min={0} />
        </div>
        <div>
          <label className="label-sm">Kategori</label>
          <select className={inputClass} value={form.category} onChange={e => set('category', e.target.value as MenuItemInput['category'])}>
            <option value="meze">Meze</option>
            <option value="grill">Izgara</option>
            <option value="signature">Özel</option>
            <option value="dessert">Tatlı</option>
            <option value="drinks">İçecek</option>
          </select>
        </div>
        <div>
          <label className="label-sm">Diyet</label>
          <select className={inputClass} value={form.dietary ?? ''} onChange={e => set('dietary', (e.target.value || null) as DietaryType)}>
            <option value="">Yok</option>
            <option value="spicy">Acılı 🌶</option>
            <option value="vegetarian">Vejetaryen 🌿</option>
            <option value="signature-meat">Özel Et 🔥</option>
          </select>
        </div>
      </div>

      <div>
        <label className="label-sm">Görsel URL</label>
        <input className={inputClass} value={form.imageUrl} onChange={e => set('imageUrl', e.target.value)} placeholder="https://..." />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="label-sm">Sıra (order)</label>
          <input type="number" className={inputClass} value={form.order} onChange={e => set('order', Number(e.target.value))} min={0} />
        </div>
        <div className="flex items-center gap-6 pt-6">
          <label className="flex items-center gap-2 text-cream/70 text-sm cursor-pointer">
            <input type="checkbox" checked={form.isChefSpecial} onChange={e => set('isChefSpecial', e.target.checked)} className="accent-terracotta w-4 h-4" />
            Şef Önerisi
          </label>
          <label className="flex items-center gap-2 text-cream/70 text-sm cursor-pointer">
            <input type="checkbox" checked={form.isActive} onChange={e => set('isActive', e.target.checked)} className="accent-terracotta w-4 h-4" />
            Aktif
          </label>
        </div>
      </div>

      <div className="flex gap-3 pt-2">
        <button type="submit" disabled={saving} className="btn-primary flex-1 text-[11px] disabled:opacity-50">
          {saving ? 'Kaydediliyor…' : initialData ? 'Güncelle' : 'Ekle'}
        </button>
        <button type="button" onClick={onCancel} className="flex-1 border border-cream/20 text-cream/60 hover:text-cream py-2.5 text-[11px] transition-colors">
          İptal
        </button>
      </div>
    </form>
  )
}
