import Document from "../models/documents.js";
import generateFileHash from "../utils/hashGenerator.js";
import Signature from "../models/Signature.js";
import addSignatureToPDF from "../services/pdfSignatureService.js";
import path from "path";
// import {
//   signPDFHash,
// } from "../services/realDscService.js";

export const uploadDocument = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No file uploaded",
      });
    }

    const fileHash = await generateFileHash(req.file.path);

    const document = await Document.create({
      originalName: req.file.originalname,
      fileName: req.file.filename,
      filePath: req.file.path,
      mimeType: req.file.mimetype,
      fileSize: req.file.size,
      hash: fileHash,
      uploadedBy: req.user.id,
    });

    return res.status(201).json({
      success: true,
      message: "Document uploaded successfully",
      hash: fileHash,
      data: document,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Upload failed",
    });
  }
};
export const verifyDocumentIntegrity = async (req, res) => {
  try {
    const { id } = req.params;

    const document = await Document.findByPk(id);

    if (!document) {
      return res.status(404).json({
        success: false,
        message: "Document not found",
      });
    }

    const fs = await import("fs");

    if (!fs.existsSync(document.filePath)) {
      return res.status(404).json({
        success: false,
        message: "Physical document file not found",
      });
    }

    const currentHash = await generateFileHash(document.filePath);

    const isValid = currentHash === document.hash;

    return res.status(200).json({
      success: true,
      valid: isValid,
      storedHash: document.hash,
      currentHash,
      message: isValid ? "Document is valid" : "Document has been tampered",
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Verification failed",
    });
  }
};
export const tamperDocument = async (req, res) => {
  try {
    const { id } = req.params;

    const document = await Document.findByPk(id);

    if (!document) {
      return res.status(404).json({
        success: false,
        message: "Document not found",
      });
    }

    const fs = await import("fs");

    fs.appendFileSync(document.filePath, "\nTAMPERED DATA");

    return res.status(200).json({
      success: true,
      message: "Document tampered successfully",
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Tampering failed",
    });
  }
};

export const signDocument = async (req, res) => {
  try {
    const { id } = req.params;

    const document = await Document.findByPk(id);

    if (!document) {
      return res.status(404).json({
        success: false,
        message: "Document not found",
      });
    }

    const signedFileName = `signed-${Date.now()}.pdf`;

    const outputPath = path.join("src/uploads/signed", signedFileName);

    await addSignatureToPDF({
      inputPath: document.filePath,
      outputPath,
      signerName: req.user.fullName,
    });

    // For real sign uncomment below code and comment addSignatureToPDF this also remove commented import have top of the code

    // const dscResponse = await signPDFHash({
    //   filePath: document.filePath,
    //   pin: req.body.pin,
    // });

    // if (!dscResponse.success) {
    //   return res.status(400).json({
    //     success: false,
    //     message: dscResponse.message,
    //   });
    // }

    // console.log("Real DSC Signature:", dscResponse.signature);

    const signedHash = await generateFileHash(outputPath);

    const signature = await Signature.create({
      documentId: document.id,
      signedBy: req.user.id,
      signerName: req.user.fullName,
      signatureHash: signedHash,
      signedFilePath: outputPath,
    });

    document.status = "SIGNED";

    await document.save();

    return res.status(200).json({
      success: true,
      message: "Document signed successfully",
      signature,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Document signing failed",
    });
  }
};
