export const DEMO_REQUEST_DIALOG_ID = 'solicitud-demostracion'

export function openDemoRequest() {
  const dialog = document.getElementById(DEMO_REQUEST_DIALOG_ID)
  if (dialog instanceof HTMLDialogElement) dialog.showModal()
}
