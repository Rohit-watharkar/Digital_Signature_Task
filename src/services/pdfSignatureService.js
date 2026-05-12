import fs from "fs";

import path from "path";

import { PDFDocument, rgb } from "pdf-lib";

const addSignatureToPDF = async ({ inputPath, outputPath, signerName }) => {
  const existingPdfBytes = fs.readFileSync(inputPath);

  const pdfDoc = await PDFDocument.load(existingPdfBytes);

  const pages = pdfDoc.getPages();

  const firstPage = pages[0];

  firstPage.drawText(`Digitally Signed By ${signerName}`, {
    x: 50,
    y: 50,
    size: 18,
    color: rgb(0, 0.53, 0.71),
  });

  firstPage.drawText(`Signed At: ${new Date().toISOString()}`, {
    x: 50,
    y: 30,
    size: 12,
    color: rgb(0, 0, 0),
  });

  const pdfBytes = await pdfDoc.save();

  const outputDir = path.dirname(outputPath);

  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, {
      recursive: true,
    });
  }

  fs.writeFileSync(outputPath, pdfBytes);

  return outputPath;
};

export default addSignatureToPDF;

//For Real signature uncomment below code and comment above code

// import fs from "fs";

// import path from "path";

// import {
//   PDFDocument,
//   rgb,
// } from "pdf-lib";

// const addSignatureToPDF = async ({
//   inputPath,
//   outputPath,
//   signerName,
// }) => {
//   const existingPdfBytes =
//     fs.readFileSync(inputPath);

//   const pdfDoc =
//     await PDFDocument.load(
//       existingPdfBytes
//     );

//   const pages = pdfDoc.getPages();

//   const firstPage = pages[0];

//   /*
//   DUMMY WATERMARK SIGNATURE
//   */

//   firstPage.drawText(
//     `Digitally Signed By ${signerName}`,
//     {
//       x: 50,
//       y: 50,
//       size: 18,
//       color: rgb(0, 0.53, 0.71),
//     }
//   );

//   firstPage.drawText(
//     `Signed At: ${new Date().toISOString()}`,
//     {
//       x: 50,
//       y: 30,
//       size: 12,
//       color: rgb(0, 0, 0),
//     }
//   );

//   const pdfBytes =
//     await pdfDoc.save();

//   const outputDir = path.dirname(
//     outputPath
//   );

//   if (!fs.existsSync(outputDir)) {
//     fs.mkdirSync(outputDir, {
//       recursive: true,
//     });
//   }

//   fs.writeFileSync(
//     outputPath,
//     pdfBytes
//   );

//   return outputPath;
// };

// export default addSignatureToPDF;
