import React, { useState } from "react";

export default function MarriageBiodataMaker() {
  const [data, setData] = useState({
    name: "",
    gender: "",
    dob: "",
    religion: "",
    caste: "",
    height: "",
    education: "",
    occupation: "",
    salary: "",
    fatherName: "",
    motherName: "",
    siblings: "",
    address: "",
    contact: "",
    expectations: "",
    photo: null,
  });

  const handleChange = (field, value) => setData({ ...data, [field]: value });

  const handlePhoto = (e) => {
    const file = e.target.files?.[0];
    if (file) setData({ ...data, photo: URL.createObjectURL(file) });
  };

  const printPDF = () => window.print();

  return (
    <div className="min-h-screen bg-pink-50 p-6">
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Form */}
        <div className="bg-white p-6 rounded-2xl shadow-lg">
          <h2 className="text-2xl font-semibold text-pink-600 mb-4">Marriage Biodata Maker</h2>

          <div className="space-y-3">
            {Object.keys(data).map(
              (key) =>
                key !== "photo" && (
                  <input
                    key={key}
                    type="text"
                    placeholder={key.replace(/([A-Z])/g, " $1").replace(/^./, (s) => s.toUpperCase())}
                    value={data[key]}
                    onChange={(e) => handleChange(key, e.target.value)}
                    className="w-full p-2 border rounded-lg text-sm"
                  />
                )
            )}

            <input type="file" accept="image/*" onChange={handlePhoto} className="w-full border rounded-lg p-2" />

            <button
              onClick={printPDF}
              className="w-full py-2 bg-pink-600 text-white rounded-lg mt-2 hover:bg-pink-700"
            >
              Export / Print PDF
            </button>
          </div>
        </div>

        {/* Right Preview */}
        <div className="bg-white p-6 rounded-2xl shadow-lg" id="preview">
          <div className="text-center">
            {data.photo ? (
              <img
                src={data.photo}
                alt="Profile"
                className="w-32 h-32 mx-auto rounded-full object-cover border-4 border-pink-200"
              />
            ) : (
              <div className="w-32 h-32 mx-auto rounded-full bg-pink-100 flex items-center justify-center text-gray-400">
                Photo
              </div>
            )}
            <h2 className="text-xl font-bold mt-2">{data.name || "Your Name"}</h2>
            <p className="text-sm text-gray-500">{data.gender && `${data.gender}, DOB: ${data.dob}`}</p>
          </div>

          <div className="mt-4 text-sm text-gray-700 space-y-1">
            <p><b>Religion:</b> {data.religion}</p>
            <p><b>Caste:</b> {data.caste}</p>
            <p><b>Height:</b> {data.height}</p>
            <p><b>Education:</b> {data.education}</p>
            <p><b>Occupation:</b> {data.occupation}</p>
            <p><b>Salary:</b> {data.salary}</p>
            <p><b>Father's Name:</b> {data.fatherName}</p>
            <p><b>Mother's Name:</b> {data.motherName}</p>
            <p><b>Siblings:</b> {data.siblings}</p>
            <p><b>Address:</b> {data.address}</p>
            <p><b>Contact:</b> {data.contact}</p>
            <p><b>Partner Expectations:</b> {data.expectations}</p>
          </div>
        </div>
      </div>

      <footer className="mt-6 text-center text-xs text-gray-500">Marriage Biodata Maker © 2025</footer>

      <style>
        {`@media print {
          body { -webkit-print-color-adjust: exact; }
          input, button { display: none !important; }
          #preview { width: 100%; box-shadow: none; }
        }`}
      </style>
    </div>
  );
}
