import React from "react";
import * as Yup from "yup";
import { useFormik } from "formik";
import CryptoJS from "crypto-js";
import "../App.css";

const validationSchema = Yup.object({
  encryptedText: Yup.string().required("Encrypted text is required"),
  secretKey: Yup.string().required("Key is required"),
});

export default function Decryption({ setDecryptedText }) {
  const formik = useFormik({
    initialValues: { encryptedText: "", secretKey: "" },
    validationSchema,
    onSubmit: (values) => {
      try {
        const decryptedBytes = CryptoJS.AES.decrypt(
          values.encryptedText,
          values.secretKey
        );
        const decrypted = decryptedBytes.toString(CryptoJS.enc.Utf8);
        setDecryptedText(decrypted || "Decryption failed.");
      } catch (e) {
        console.error("Decryption error:", e);
        setDecryptedText("Decryption failed.");
      }
    },
  });

  return (
    <form onSubmit={formik.handleSubmit} className="section">
      <h2>Decryption</h2>
      <div className="input-group">
        <label>Encrypted Text:</label>
        <textarea
          name="encryptedText"
          value={formik.values.encryptedText}
          onChange={formik.handleChange}
          placeholder="Enter encrypted text to decrypt..."
          rows={2}
        />
        {formik.touched.encryptedText && formik.errors.encryptedText && (
          <div className="error">{formik.errors.encryptedText}</div>
        )}
      </div>
      <div className="input-group">
        <label>Secret Key:</label>
        <input
          type="text"
          name="secretKey"
          value={formik.values.secretKey}
          onChange={formik.handleChange}
          placeholder="Enter secret key..."
        />
        {formik.touched.secretKey && formik.errors.secretKey && (
          <div className="error">{formik.errors.secretKey}</div>
        )}
      </div>
      <button type="submit" className="btn decrypt-btn">
        Decrypt
      </button>
    </form>
  );
}
