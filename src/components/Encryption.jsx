import React from "react";
import * as Yup from "yup";
import { useFormik } from "formik";
import CryptoJS from "crypto-js";
import "../App.css";

const validationSchema = Yup.object({
  plainText: Yup.string().required("Text is required"),
  secretKey: Yup.string().required("Key is required"),
});

export default function Encryption({ setEncryptedText }) {
  const formik = useFormik({
    initialValues: { plainText: "", secretKey: "" },
    validationSchema,
    onSubmit: (values) => {
      const encrypted = CryptoJS.AES.encrypt(
        values.plainText,
        values.secretKey
      ).toString();
      setEncryptedText(encrypted);
    },
  });

  return (
    <form onSubmit={formik.handleSubmit} className="section">
      <h2>Encryption</h2>
      <div className="input-group">
        <label>Plain Text:</label>
        <textarea
          name="plainText"
          value={formik.values.plainText}
          onChange={formik.handleChange}
          placeholder="Enter text to encrypt..."
          rows={2}
        />
        {formik.touched.plainText && formik.errors.plainText && (
          <div className="error">{formik.errors.plainText}</div>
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
      <button type="submit" className="btn encrypt-btn">
        Encrypt
      </button>
    </form>
  );
}
