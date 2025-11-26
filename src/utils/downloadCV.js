import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export async function downloadCVAsPDF() {
  try {
    // Charger le HTML du CV
    const response = await fetch('/cv.html');
    const htmlContent = await response.text();
    
    // Créer un iframe caché pour charger le HTML
    const iframe = document.createElement('iframe');
    iframe.style.position = 'absolute';
    iframe.style.left = '-9999px';
    iframe.style.width = '210mm';
    iframe.style.height = '297mm';
    document.body.appendChild(iframe);
    
    const iframeDoc = iframe.contentDocument || iframe.contentWindow.document;
    iframeDoc.open();
    iframeDoc.write(htmlContent);
    iframeDoc.close();
    
    // Attendre que le contenu soit chargé
    await new Promise((resolve) => {
      if (iframe.contentWindow) {
        iframe.contentWindow.onload = resolve;
      } else {
        setTimeout(resolve, 1000);
      }
    });
    
    // Attendre un peu plus pour que les images se chargent
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const cvElement = iframeDoc.querySelector('.cv-image-container') || iframeDoc.querySelector('img') || iframeDoc.body;
    
    // Générer le canvas
    const canvas = await html2canvas(cvElement, {
      scale: 2,
      useCORS: true,
      logging: false,
      backgroundColor: '#ffffff',
      width: cvElement.scrollWidth,
      height: cvElement.scrollHeight
    });
    
    // Créer le PDF
    const imgData = canvas.toDataURL('image/png', 1.0);
    const pdf = new jsPDF('p', 'mm', 'a4');
    const imgWidth = 210; // A4 width in mm
    const pageHeight = 297; // A4 height in mm
    const imgHeight = (canvas.height * imgWidth) / canvas.width;
    let heightLeft = imgHeight;
    let position = 0;
    
    pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
    heightLeft -= pageHeight;
    
    while (heightLeft > 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
    }
    
    // Nettoyer l'iframe
    document.body.removeChild(iframe);
    
    // Ouvrir le PDF dans un nouvel onglet
    const pdfBlob = pdf.output('blob');
    const pdfUrl = URL.createObjectURL(pdfBlob);
    window.open(pdfUrl, '_blank');
    
    // Nettoyer l'URL après un délai
    setTimeout(() => {
      URL.revokeObjectURL(pdfUrl);
    }, 100);
  } catch (error) {
    console.error('Erreur lors de la génération du PDF:', error);
    // Fallback: ouvrir la page pour impression manuelle
    window.open('/cv.html', '_blank');
    alert('Une erreur est survenue. La page du CV a été ouverte. Vous pouvez utiliser "Imprimer" puis "Enregistrer en PDF" pour télécharger le CV.');
  }
}

