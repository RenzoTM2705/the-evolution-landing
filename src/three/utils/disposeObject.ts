import type { Material, Object3D, Texture } from 'three'

/** Frees geometries, materials and textures of an object tree (GPU memory). */
export function disposeObject(root: Object3D): void {
  root.traverse((obj) => {
    const mesh = obj as Object3D & { geometry?: { dispose(): void }; material?: Material | Material[] }
    mesh.geometry?.dispose()
    const materials = Array.isArray(mesh.material) ? mesh.material : mesh.material ? [mesh.material] : []
    for (const material of materials) {
      for (const value of Object.values(material)) {
        if (value && typeof value === 'object' && (value as Texture).isTexture) (value as Texture).dispose()
      }
      const uniforms = (material as Material & { uniforms?: Record<string, { value: unknown }> }).uniforms
      if (uniforms) {
        for (const u of Object.values(uniforms)) {
          if (u.value && typeof u.value === 'object' && (u.value as Texture).isTexture) (u.value as Texture).dispose()
        }
      }
      material.dispose()
    }
  })
}
