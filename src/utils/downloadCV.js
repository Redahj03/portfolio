import jsPDF from 'jspdf';

// Callback pour mettre à jour l'état de chargement
let loadingCallback = null;

export function setLoadingCallback(callback) {
  loadingCallback = callback;
}

export async function downloadCVAsPDF() {
  // Afficher le chargement
  if (loadingCallback) {
    loadingCallback(true);
  }

  try {
    // Charger l'image directement (plus rapide que html2canvas)
    const img = new Image();
    
    // Créer une promesse pour attendre le chargement de l'image
    await new Promise((resolve, reject) => {
      img.onload = () => {
        // Attendre un peu pour s'assurer que l'image est complètement chargée
        setTimeout(resolve, 100);
      };
      img.onerror = (error) => {
        console.error('Erreur de chargement de l\'image:', error);
        reject(new Error('Impossible de charger l\'image du CV'));
      };
      // Utiliser le chemin absolu pour éviter les problèmes CORS
      img.src = window.location.origin + '/cv_Mohamed.png';
    });

    // Créer le PDF directement à partir de l'image
    const pdf = new jsPDF('p', 'mm', 'a4');
    const imgWidth = 210; // A4 width in mm
    const pageHeight = 297; // A4 height in mm
    
    // Calculer les dimensions de l'image pour qu'elle s'adapte à la page
    const imgHeight = (img.height * imgWidth) / img.width;
    
    // Ajouter l'image au PDF
    pdf.addImage(img, 'PNG', 0, 0, imgWidth, imgHeight);
    
    // Si l'image est plus haute qu'une page, ajouter des pages supplémentaires
    let heightLeft = imgHeight;
    let position = 0;
    
    if (heightLeft > pageHeight) {
      while (heightLeft > 0) {
        position = heightLeft - imgHeight;
        if (position < -pageHeight) {
          pdf.addPage();
          pdf.addImage(img, 'PNG', 0, position, imgWidth, imgHeight);
        }
        heightLeft -= pageHeight;
      }
    }
    
    // Télécharger directement le PDF au lieu de l'ouvrir
    pdf.save('CV_Mohamed_EL_HAJJAJI.pdf');
    
    // Masquer le chargement
    if (loadingCallback) {
      loadingCallback(false);
    }
  } catch (error) {
    console.error('Erreur lors de la génération du PDF:', error);
    
    // Masquer le chargement
    if (loadingCallback) {
      loadingCallback(false);
    }
    
    // Fallback: ouvrir la page pour impression manuelle
    window.open('/cv.html', '_blank');
  }
}

