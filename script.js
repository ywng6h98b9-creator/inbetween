const ticketDialog = document.querySelector('dialog');
for (const button of document.querySelectorAll('.buy')) {
  button.addEventListener('click', () => ticketDialog.showModal());
}
