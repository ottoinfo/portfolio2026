'use client'

import { createContext, ReactNode, useCallback, useContext, useMemo, useState } from "react"

interface DialogContextType {
  open: boolean
  openDialog: () => void
  closeDialog: () => void
  toggleDialog: () => void
}

const DialogContext = createContext<DialogContextType | undefined>(undefined)

export function useDialog() {
  const context = useContext(DialogContext)
  if (context === undefined) {
    throw new Error('useDialog must be used within a DialogProvider')
  }
  return context
}

export default function DialogProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false)

  const openDialog = useCallback(() => {
    setOpen(true)
  }, [])

  const closeDialog = useCallback(() => {
    setOpen(false)
  }, [])

  const toggleDialog = useCallback(() => {
    setOpen((prev) => !prev)
  }, [])

  const value = useMemo(
    () => ({
      open,
      openDialog,
      closeDialog,
      toggleDialog,
    }),
    [open, openDialog, closeDialog, toggleDialog]
  )

  return <DialogContext.Provider value={value}>{children}</DialogContext.Provider>
}



