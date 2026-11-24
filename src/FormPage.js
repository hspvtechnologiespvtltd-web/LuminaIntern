
import React, { useState, useEffect } from "react";

const initialFormData = {
  fullName: "",
  email: "",
  phone: "",
  quali: "",
  college: "",
  year: "",
  semester: "",
  internrole: "",
  duration: "",
  message: "",
  utr: "",
};

export default function FormPage() {
  const [formData, setFormData] = useState(initialFormData);
  const [paymentFile, setPaymentFile] = useState(null);
  const [paymentImage, setPaymentImage] = useState("");
  const [paymentDone, setPaymentDone] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  useEffect(() => {
    return () => {
      if (paymentImage) {
        URL.revokeObjectURL(paymentImage);
      }
    };
  }, [paymentImage]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setStatus({
        type: "error",
        message: "Please upload a valid image.",
      });
      e.target.value = "";
      return;
    }

    if (file.size > 3 * 1024 * 1024) {
      setStatus({
        type: "error",
        message: "Image size must be below 3 MB.",
      });
      e.target.value = "";
      return;
    }

    setPaymentFile(file);
    setPaymentImage(URL.createObjectURL(file));
    setStatus({ type: "", message: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!paymentDone) {
      setStatus({
        type: "error",
        message: "Please confirm that payment is completed.",
      });
      return;
    }

    if (!paymentFile) {
      setStatus({
        type: "error",
        message: "Please upload your payment screenshot.",
      });
      return;
    }

    if (!termsAccepted) {
      setStatus({
        type: "error",
        message: "Please accept the Terms & Conditions.",
      });
      return;
    }

    setLoading(true);
    setStatus({ type: "", message: "" });

    try {
      const data = new FormData();

      Object.entries(formData).forEach(([key, value]) => {
        data.append(key, value);
      });

      data.append("paymentScreenshot", paymentFile);
      data.append("paymentDone", "Yes");

      const response = await fetch("/api/submit-internship", {
        method: "POST",
        body: data,
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Unable to submit registration."
        );
      }

      setStatus({
        type: "success",
        message:
          "Registration submitted successfully! Your details have been sent to LuminaIntern.",
      });

      setFormData(initialFormData);
      setPaymentFile(null);
      setPaymentImage("");
      setPaymentDone(false);
      setTermsAccepted(false);

      e.target.reset();

    } catch (error) {
      setStatus({
        type: "error",
        message: error.message || "Something went wrong. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    if (paymentImage) {
      URL.revokeObjectURL(paymentImage);
    }

    setFormData(initialFormData);
    setPaymentFile(null);
    setPaymentImage("");
    setPaymentDone(false);
    setTermsAccepted(false);
    setStatus({ type: "", message: "" });

    document.getElementById("internship-form")?.reset();
  };

  const inputClass =
    "w-full border-b-2 border-gray-300 focus:border-purple-600 outline-none py-2 bg-transparent";

  const cardClass =
    "bg-white p-6 rounded-xl shadow-md";

  return (
    <div className="min-h-screen bg-[#f0ebf8] py-10 px-4">
      <div className="max-w-3xl mx-auto">

        {/* Header Image */}
        <div className="w-full mb-7">
          <img
            src="/image/header.png"
            alt="LuminaIntern Header"
            className="w-full h-65 object-cover rounded-2xl shadow-lg"
          />
        </div>

        {/* Form Heading */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden mb-6">
          <div className="h-3 bg-purple-600" />

          <div className="p-6">
            <h1 className="text-3xl font-bold text-gray-800">
              Internship Registration Form
            </h1>

            <p className="text-gray-600 mt-3">
              Fill all required details carefully.
            </p>
          </div>
        </div>

        <form
          id="internship-form"
          onSubmit={handleSubmit}
          className="space-y-6"
        >

          {/* Full Name */}
          <div className={cardClass}>
            <label className="block text-lg font-medium mb-3">
              Full Name <span className="text-red-500">*</span>
            </label>

            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Your full name"
              className={inputClass}
              required
            />
          </div>

          {/* Email */}
          <div className={cardClass}>
            <label className="block text-lg font-medium mb-3">
              Email Address <span className="text-red-500">*</span>
            </label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Your email address"
              className={inputClass}
              required
            />
          </div>

          {/* Phone */}
          <div className={cardClass}>
            <label className="block text-lg font-medium mb-3">
              Phone Number (WhatsApp Number)
            </label>

            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Your WhatsApp number"
              className={inputClass}
            />
          </div>

          {/* Qualification */}
          <div className={cardClass}>
            <label className="block text-lg font-medium mb-3">
              Present Education Qualification
            </label>

            <input
              type="text"
              name="quali"
              value={formData.quali}
              onChange={handleChange}
              placeholder="B.Tech, BCA, MCA..."
              className={inputClass}
            />
          </div>

          {/* College */}
          <div className={cardClass}>
            <label className="block text-lg font-medium mb-3">
              College Name
            </label>

            <input
              type="text"
              name="college"
              value={formData.college}
              onChange={handleChange}
              placeholder="Your college name"
              className={inputClass}
            />
          </div>

          {/* Admission Year */}
          <div className={cardClass}>
            <label className="block text-lg font-medium mb-3">
              Year of Admission
            </label>

            <input
              type="text"
              name="year"
              value={formData.year}
              onChange={handleChange}
              placeholder="2024"
              className={inputClass}
            />
          </div>

          {/* Semester */}
          <div className={cardClass}>
            <label className="block text-lg font-medium mb-3">
              Semester
            </label>

            <select
              name="semester"
              value={formData.semester}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-3"
            >
              <option value="">Select Semester</option>
              {[
                "1st Semester",
                "2nd Semester",
                "3rd Semester",
                "4th Semester",
                "5th Semester",
                "6th Semester",
                "7th Semester",
                "8th Semester",
                "Passed Out",
              ].map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          {/* Internship Role */}
          <div className={cardClass}>
            <label className="block text-lg font-medium mb-3">
              Internship Role
            </label>

            <select
              name="internrole"
              value={formData.internrole}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-3"
            >
              <option value="">Select Role</option>
              {[
                "Web Development",
                "C++ Programming",
                "Java Programming",
                "Python Programming",
                "App Development",
                "Software Development",
                "Data Structure and Algorithms (DSA)",
                "AI & Machine Learning",
                "UI/UX",
                "Embedded Systems",
                "Cyber Security",
                "VLSI",
                "Digital Marketing",
                "HR Management",
                "AutoCAD",
                "Finance",
              ].map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          {/* Duration */}
          <div className={cardClass}>
            <label className="block text-lg font-medium mb-3">
              Internship Duration
            </label>

            <select
              name="duration"
              value={formData.duration}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-3"
            >
              <option value="">Select Duration</option>
              {[
                "2 Weeks - ₹149",
                "4 Weeks - ₹199",
                "6 Weeks - ₹299",
                "8 Weeks - ₹349",
                "12 Weeks - ₹449",
                "16 Weeks - ₹499",
                "20 Weeks - ₹549",
                "24 Weeks - ₹599",
              ].map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          {/* Message */}
          <div className={cardClass}>
            <label className="block text-lg font-medium mb-3">
              Why do you want this internship?
            </label>

            <textarea
              rows="4"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Write your answer..."
              className="w-full border border-gray-300 rounded-lg p-3 outline-none"
            />
          </div>

          {/* Important */}
          <div className={cardClass}>
            <p className="text-lg font-medium">
              <b><u>Important:</u></b>{" "}
              A one-time registration fee is required for this
              internship, depending on the duration selected
              by the candidate.
            </p>
          </div>

          {/* Payment Information */}
          <div className={cardClass}>
            <p className="text-lg leading-8">
              <b>Why Do We Charge for Our Services?</b>
              <br />
              We charge a nominal registration fee to provide
              high-quality learning resources, daily assignments,
              24×7 support, mentorship, live sessions, quick query
              resolution, and certification.
              <br /><br />
              <u>Note:</u> After this one-time payment, there are
              no additional charges for training or internship services.
              <br />
              If you face any issue while scanning the QR code,
              you can pay via GPay/PhonePe on:
              <b> 9523985624</b>
            </p>

            <div className="text-center mt-6">
              <h2 className="text-2xl font-bold mb-4">
                Scan QR Code
              </h2>

              <img
                src="/image/Qr.png"
                alt="Payment QR Code"
                className="w-56 mx-auto rounded-xl border shadow-lg"
              />

              <label className="flex items-center justify-center gap-3 mt-5">
                <input
                  type="checkbox"
                  checked={paymentDone}
                  onChange={(e) => setPaymentDone(e.target.checked)}
                  className="w-5 h-5 accent-purple-600"
                />

                <span className="text-gray-700">
                  Payment Done
                </span>
              </label>
            </div>
          </div>

          {/* UTR */}
          <div className={cardClass}>
            <label className="block text-lg font-medium mb-3">
              UTR Number
            </label>

            <input
              type="text"
              name="utr"
              value={formData.utr}
              onChange={handleChange}
              placeholder="Enter UTR Number"
              className={inputClass}
            />
          </div>

          {/* Payment Screenshot */}
          <div className={cardClass}>
            <label className="block text-lg font-medium mb-4">
              Upload Payment Screenshot
              <span className="text-red-500"> *</span>
            </label>

            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleImageChange}
              className="w-full border p-3 rounded-lg"
              required
            />

            <p className="text-sm text-gray-500 mt-2">
              JPG, PNG or WEBP. Maximum file size: 3 MB.
            </p>

            {paymentImage && (
              <img
                src={paymentImage}
                alt="Payment Preview"
                className="mt-5 w-72 rounded-xl border shadow-lg"
              />
            )}
          </div>

          {/* Terms */}
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id="terms"
              checked={termsAccepted}
              onChange={(e) => setTermsAccepted(e.target.checked)}
              className="w-5 h-5 accent-purple-600"
            />

            <label htmlFor="terms" className="text-gray-700">
              I agree to the Terms & Conditions.
            </label>
          </div>

          {/* Status */}
          {status.message && (
            <div
              role="alert"
              className={`p-4 rounded-lg ${
                status.type === "success"
                  ? "bg-green-100 text-green-800"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {status.message}
            </div>
          )}

          {/* Buttons */}
          <div className="flex justify-between items-center gap-4">
            <button
              type="submit"
              disabled={loading}
              className="bg-purple-600 hover:bg-purple-700 disabled:opacity-60 text-white px-8 py-3 rounded-lg font-semibold transition"
            >
              {loading ? "Submitting..." : "Submit Registration"}
            </button>

            <button
              type="button"
              onClick={handleClear}
              disabled={loading}
              className="text-purple-600 font-medium"
            >
              Clear Form
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}
