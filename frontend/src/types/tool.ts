import { Machine } from "./machine"

export interface Tool {
  id: number
  matricule: string
  dimension_cuivre: string | null
  dimension_isolation: string | null
  photo_path: string | null
  created_at: string
  updated_at: string
  machine: Machine
}
