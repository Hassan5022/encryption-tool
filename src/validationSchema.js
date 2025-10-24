import * as Yup from "yup";

export const encryptionSchema = Yup.object({
  plainText: Yup.string().required("Text is required"),
  secretKey: Yup.string().required("Key is required"),
});

export const decryptionSchema = Yup.object({
  encryptedText: Yup.string().required("Encrypted text is required"),
  secretKey: Yup.string().required("Key is required"),
});
