import { useState } from 'react'
import { useMenuItems } from '../../hooks/useMenuItems'
import MenuItemForm from '../../components/admin/MenuItemForm'
import { addMenuItem, updateMenuItem, deleteMenuItem, type MenuItemDoc, type MenuItemInput } from '../../services/menuService'
import { seedMenuToFirestore } from '../../utils/seedMenu'

const CATEGORY_LABELS: Record<string, string> = {
  meze: 'Meze', grill: 'Izgara', signature: 'Özel', dessert: 'Tatlı', drinks: 'İçecek',
}

export default function MenuAdminPage() {
  const { items, loading } = useMenuItems()
  const [editing, setEditing] = useState<MenuItemDoc | null>(null)
  const [adding, setAdding] = useState(false)
  const [seeding, setSeeding] = useState(false)

  async function handleSave(data: MenuItemInput) {
    if (editing) {
      await updateMenuItem(editing.id, data)
      setEditing(null)
    } else {
      await addMenuItem(data)
      setAdding(false)
    }
  }

  async function handleDelete(item: MenuItemDoc) {
    if (window.confirm(`"${item.nameTr}" silinsin mi?`)) {
      await deleteMenuItem(item.id)
    }
  }

  async function handleSeed() {
    setSeeding(true)
    try {
      await seedMenuToFirestore()
    } finally {
      setSeeding(false)
    }
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-cream font-serif text-2xl">Menü Yönetimi</h2>
          <p className="text-cream/40 text-sm mt-1">Menü öğelerini ekle, düzenle veya kaldır</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={handleSeed}
            disabled={seeding}
            className="text-[11px] border border-cream/20 text-cream/50 hover:text-cream px-4 py-2 transition-colors disabled:opacity-40"
          >
            {seeding ? 'Yükleniyor…' : 'Statik Veriyi Yükle'}
          </button>
          <button
            onClick={() => { setAdding(true); setEditing(null) }}
            className="btn-primary text-[11px]"
          >
            + Yeni Ekle
          </button>
        </div>
      </div>

      {/* Add / Edit form */}
      {(adding || editing) && (
        <div className="bg-charcoal-800 border border-cream/10 p-6">
          <h3 className="text-cream text-sm font-medium mb-5">
            {editing ? `Düzenle: ${editing.nameTr}` : 'Yeni Menü Öğesi'}
          </h3>
          <MenuItemForm
            initialData={editing ?? undefined}
            onSave={handleSave}
            onCancel={() => { setAdding(false); setEditing(null) }}
          />
        </div>
      )}

      {/* Items table */}
      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="w-8 h-8 border-2 border-terracotta border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <div className="bg-charcoal-800 border border-cream/10 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-cream/10 text-cream/40 text-[11px] tracking-widest uppercase">
                <th className="text-left py-3 px-4">Görsel</th>
                <th className="text-left py-3 px-4">İsim</th>
                <th className="text-left py-3 px-4">Kategori</th>
                <th className="text-left py-3 px-4">Fiyat</th>
                <th className="text-left py-3 px-4">Durum</th>
                <th className="text-left py-3 px-4">İşlem</th>
              </tr>
            </thead>
            <tbody>
              {items.map(item => (
                <tr key={item.id} className="border-b border-cream/5 hover:bg-cream/3 transition-colors">
                  <td className="py-3 px-4">
                    <img
                      src={item.imageUrl}
                      alt={item.nameTr}
                      className="w-12 h-12 object-cover"
                      loading="lazy"
                    />
                  </td>
                  <td className="py-3 px-4">
                    <div className="text-cream">{item.nameTr}</div>
                    <div className="text-cream/40 text-xs">{item.nameEn}</div>
                  </td>
                  <td className="py-3 px-4 text-cream/60">{CATEGORY_LABELS[item.category]}</td>
                  <td className="py-3 px-4 text-terracotta font-medium">₺{item.price}</td>
                  <td className="py-3 px-4">
                    <div className="flex gap-2">
                      {item.isChefSpecial && (
                        <span className="text-[10px] bg-terracotta/20 text-terracotta px-2 py-0.5">Şef Önerisi</span>
                      )}
                      {item.isActive === false && (
                        <span className="text-[10px] bg-red-500/20 text-red-400 px-2 py-0.5">Pasif</span>
                      )}
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex gap-2">
                      <button
                        onClick={() => { setEditing(item); setAdding(false) }}
                        className="text-[11px] border border-cream/20 text-cream/60 hover:text-cream px-3 py-1 transition-colors"
                      >
                        Düzenle
                      </button>
                      <button
                        onClick={() => handleDelete(item)}
                        className="text-[11px] border border-red-500/30 text-red-400 hover:bg-red-500/10 px-3 py-1 transition-colors"
                      >
                        Sil
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
