// 'use client'

// import * as React from 'react'

// interface DialogContextType {
//   open: boolean
//   openDialog: () => void
//   closeDialog: () => void
//   toggleDialog: () => void
// }

// const DialogContext = React.createContext<DialogContextType | undefined>(undefined)

// export function DialogProvider({ children }: { children: React.ReactNode }) {
//   const [open, setOpen] = React.useState(false)

//   const openDialog = React.useCallback(() => {
//     setOpen(true)
//   }, [])

//   const closeDialog = React.useCallback(() => {
//     setOpen(false)
//   }, [])

//   const toggleDialog = React.useCallback(() => {
//     setOpen((prev) => !prev)
//   }, [])

//   const value = React.useMemo(
//     () => ({
//       open,
//       openDialog,
//       closeDialog,
//       toggleDialog,
//     }),
//     [open, openDialog, closeDialog, toggleDialog]
//   )

//   return <DialogContext.Provider value={value}>{children}</DialogContext.Provider>
// }

// export function useDialog() {
//   const context = React.useContext(DialogContext)
//   if (context === undefined) {
//     throw new Error('useDialog must be used within a DialogProvider')
//   }
//   return context
// }

