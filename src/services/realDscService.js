// import fs from "fs";
// import crypto from "crypto";
// import pkcs11js from "pkcs11js";

// /*
// ===========================================
// REAL USB DIGITAL SIGNATURE SERVICE
// ===========================================

// Required Packages:

// npm install pkcs11js

// Required Software:
// - USB Token Driver
// - Python
// - Visual Studio Build Tools

// Examples:
// - ePass2003
// - ProxKey

// ===========================================
// */

// const pkcs11 = new pkcs11js.PKCS11();

// /*
// ===========================================
// LOAD TOKEN DRIVER DLL
// ===========================================

// Replace DLL path according to token.

// Examples:

// ePass Token:
// C:/Windows/System32/eps2003csp11.dll

// ProxKey:
// C:/Windows/System32/wdpkcs.dll

// ===========================================
// */

// pkcs11.load("C:/Windows/System32/eps2003csp11.dll");

// pkcs11.C_Initialize();

// /*
// ===========================================
// REAL DSC SIGN FUNCTION
// ===========================================
// */

// export const signPDFHash = async ({ filePath, pin }) => {
//   try {
//     /*
//     ===========================================
//     STEP 1
//     DETECT CONNECTED TOKENS
//     ===========================================
//     */

//     const slots = pkcs11.C_GetSlotList(true);

//     if (!slots.length) {
//       throw new Error("USB Token not connected");
//     }

//     /*
//     ===========================================
//     STEP 2
//     OPEN TOKEN SESSION
//     ===========================================
//     */

//     const session = pkcs11.C_OpenSession(
//       slots[0],
//       pkcs11js.CKF_SERIAL_SESSION | pkcs11js.CKF_RW_SESSION,
//     );

//     /*
//     ===========================================
//     STEP 3
//     LOGIN USING TOKEN PIN
//     ===========================================
//     */

//     pkcs11.C_Login(session, 1, pin);

//     /*
//     ===========================================
//     STEP 4
//     READ PDF FILE
//     ===========================================
//     */

//     const pdfBuffer = fs.readFileSync(filePath);

//     /*
//     ===========================================
//     STEP 5
//     GENERATE SHA256 HASH
//     ===========================================
//     */

//     const hash = crypto.createHash("sha256").update(pdfBuffer).digest();

//     /*
//     ===========================================
//     STEP 6
//     FIND PRIVATE KEY INSIDE TOKEN
//     ===========================================
//     */

//     pkcs11.C_FindObjectsInit(session, [
//       {
//         type: pkcs11js.CKA_CLASS,
//         value: pkcs11js.CKO_PRIVATE_KEY,
//       },
//     ]);

//     const keys = pkcs11.C_FindObjects(session, 1);

//     pkcs11.C_FindObjectsFinal(session);

//     if (!keys.length) {
//       throw new Error("Private key not found in token");
//     }

//     const privateKey = keys[0];

//     /*
//     ===========================================
//     STEP 7
//     INITIALIZE SIGNING
//     ===========================================
//     */

//     pkcs11.C_SignInit(
//       session,
//       {
//         mechanism: pkcs11js.CKM_SHA256_RSA_PKCS,
//       },
//       privateKey,
//     );

//     /*
//     ===========================================
//     STEP 8
//     SIGN HASH USING USB TOKEN
//     ===========================================
//     */

//     const signature = pkcs11.C_Sign(session, hash);

//     /*
//     ===========================================
//     STEP 9
//     LOGOUT & CLOSE SESSION
//     ===========================================
//     */

//     pkcs11.C_Logout(session);

//     pkcs11.C_CloseSession(session);

//     /*
//     ===========================================
//     RETURN SIGNATURE
//     ===========================================
//     */

//     return {
//       success: true,

//       signature: signature.toString("base64"),

//       message: "PDF hash signed successfully",
//     };
//   } catch (error) {
//     console.error(error);

//     return {
//       success: false,
//       message: error.message,
//     };
//   }
// };
