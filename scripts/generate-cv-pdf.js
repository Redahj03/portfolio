// Script pour générer le PDF du CV à partir du HTML
// Utilisation: node scripts/generate-cv-pdf.js
// Nécessite: npm install puppeteer

const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');

async function generatePDF() {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  
  // Chemin vers le fichier HTML
  const htmlPath = path.join(__dirname, '../public/cv.html');
  const htmlContent = fs.readFileSync(htmlPath, 'utf8');
  
  // Charger le HTML dans la page
  await page.setContent(htmlContent, { waitUntil: 'networkidle0' });
  
  // Générer le PDF
  const pdfPath = path.join(__dirname, '../public/cv.pdf');
  await page.pdf({
    path: pdfPath,
    format: 'A4',
    printBackground: true,
    margin: {
      top: '0mm',
      right: '0mm',
      bottom: '0mm',
      left: '0mm'
    }
  });
  
  await browser.close();
  console.log('✅ PDF généré avec succès: public/cv.pdf');
}

generatePDF().catch(console.error);

