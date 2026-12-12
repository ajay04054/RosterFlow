
import { useState } from 'react'
import './BrandManagement.css'

function BrandManagement({
  brands = [],
  onAddBrand,
  onUpdateBrand,
  onDeleteBrand,
}) {
  const [brandName, setBrandName] = useState('')
  const [editingId, setEditingId] = useState(null)

  async function handleSubmit(event) {
    event.preventDefault()

    const trimmedName = brandName.trim()
    if (!trimmedName) return

    try {
      if (editingId !== null) {
        await onUpdateBrand({
          id: editingId,
          name: trimmedName,
        })

        setEditingId(null)
      } else {
        await onAddBrand(trimmedName)
      }

      setBrandName('')
    } catch (error) {
      alert(error.message || 'Something went wrong.')
    }
  }

  function handleEdit(brand) {
    setBrandName(brand.name)
    setEditingId(brand.id)
  }

  async function handleDelete(id) {
    const confirmed = window.confirm(
      'Are you sure you want to delete this brand?'
    )

    if (!confirmed) return

    try {
      await onDeleteBrand(id)

      if (editingId === id) {
        setEditingId(null)
        setBrandName('')
      }
    } catch (error) {
      alert(error.message || 'Unable to delete brand.')
    }
  }

  return (
    <section className="brand-section">
      <h2>Brand Management</h2>
      <p>Add, edit and manage brands.</p>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter brand name"
          value={brandName}
          onChange={(event) => setBrandName(event.target.value)}
          required
        />

        <button type="submit">
          {editingId !== null ? 'Update Brand' : '+ Add Brand'}
        </button>
      </form>

      <div className="brand-list">
        {brands.map((brand) => (
          <div className="brand-item" key={brand.id}>
            <h3>{brand.name}</h3>

            <button type="button" onClick={() => handleEdit(brand)}>
              Edit
            </button>

            <button type="button" onClick={() => handleDelete(brand.id)}>
              Delete
            </button>
          </div>
        ))}
      </div>
    </section>
  )
}

export default BrandManagement
