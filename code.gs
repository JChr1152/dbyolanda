// Deploy: Deploy > New deployment > Web app
// Execute as: Me | Who has access: Anyone
function doGet() {
  return HtmlService.createTemplateFromFile('index').evaluate()
    .setTitle('Untuk Debby 🌸')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1, viewport-fit=cover');
}

// Dipakai index.html untuk memuat file musik.html
function include(name) {
  return HtmlService.createHtmlOutputFromFile(name).getContent();
}

// Balasan dari Debby dikirim ke emailmu
function sendReply(text) {
  MailApp.sendEmail(Session.getEffectiveUser().getEmail(),
    'Balasan ulang tahun 💌', String(text).slice(0, 2000));
  return true;
}
