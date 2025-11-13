import { QrCode, RefreshCw, Upload } from "lucide-react";
import { useState } from "react";
import { useSetQr } from "../../hooks/updateqr/useSetQr";
import { useUpdateQr } from "../../hooks/updateqr/useUpdateQr";

const COLORS = {
  bgGradientFrom: "#e0f2ff",
  bgGradientVia: "#ffffff",
  bgGradientTo: "#d9e8ff",
  btn: "#ffb74d",
  btnHover: "#ff9f1a",
  updateBtn: "#1976d2",
  updateBtnHover: "#1256a3",
  icon: "#1976d2",
  uploadBorder: "#90caf9",
  uploadBgFrom: "#e3f2fd",
  uploadBgTo: "#bbdefb",
  textMain: "#0d47a1",
  textSub: "#616161",
};

export default function ChangeScanner() {
  const [qrCodeUrl, setQrCodeUrl] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);

  const { uploadQr, loading: uploadLoading, error: uploadError, success: uploadSuccess } = useSetQr();
  const { updateAdminQr, loading: updateLoading, error: updateError, success: updateSuccess } = useUpdateQr();

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setQrCodeUrl(URL.createObjectURL(file));
    setSelectedFile(file);
  };

  const handleUpload = async () => {
    if (!selectedFile) return alert("Please select a file first!");
    await uploadQr(selectedFile);
  };

  const handleUpdate = async () => {
    if (!selectedFile) return alert("Please select a file first!");
    await updateAdminQr(selectedFile);
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4"
      style={{
        background: `linear-gradient(to bottom right, ${COLORS.bgGradientFrom}, ${COLORS.bgGradientVia}, ${COLORS.bgGradientTo})`,
      }}
    >
      <div className="w-full max-w-md sm:max-w-lg bg-white/90 backdrop-blur-lg rounded-2xl border border-white/20 shadow-xl p-6 sm:p-8 flex flex-col sm:flex-row gap-6 sm:gap-8">
        {/* Left Section - Upload */}
        <div className="flex-1 flex flex-col items-center gap-4">
          <div className="p-3 bg-blue-100 rounded-full shadow-inner">
            <QrCode className="w-10 h-10" style={{ color: COLORS.icon }} />
          </div>
          <h1
            className="text-xl sm:text-2xl font-bold text-center"
            style={{ color: COLORS.textMain }}
          >
            Manage QR Code Scanner
          </h1>
          <p className="text-center text-sm" style={{ color: COLORS.textSub }}>
            Upload or update your QR code below
          </p>

          {/* Upload Zone */}
          <label
            className="group relative flex flex-col items-center justify-center w-full h-36 sm:h-40 border-2 border-dashed rounded-xl cursor-pointer transition-all duration-300"
            style={{
              borderColor: COLORS.uploadBorder,
              background: `linear-gradient(to br, ${COLORS.uploadBgFrom}, ${COLORS.uploadBgTo})`,
            }}
          >
            <Upload
              className="w-10 h-10 mb-2 group-hover:scale-110 transition-transform duration-300"
              style={{ color: COLORS.icon }}
            />
            <span
              className="font-medium text-sm sm:text-base group-hover:text-blue-900"
              style={{ color: COLORS.textMain }}
            >
              Click to upload
            </span>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
          </label>

          {/* Upload & Update Buttons */}
          {selectedFile && (
            <div className="flex flex-col sm:flex-row gap-3 mt-3 w-full justify-center">
              {/* Upload Button */}
              <button
                onClick={handleUpload}
                disabled={uploadLoading}
                className="px-6 py-2 font-semibold rounded-lg transition-all duration-300 shadow-md"
                style={{
                  backgroundColor: COLORS.btn,
                  color: "#fff",
                }}
                onMouseOver={(e) =>
                  (e.currentTarget.style.backgroundColor = COLORS.btnHover)
                }
                onMouseOut={(e) =>
                  (e.currentTarget.style.backgroundColor = COLORS.btn)
                }
              >
                {uploadLoading ? "Uploading..." : "Upload QR"}
              </button>

              {/* Update Button */}
              <button
                onClick={handleUpdate}
                disabled={updateLoading}
                className="px-6 py-2 font-semibold rounded-lg transition-all duration-300 shadow-md flex items-center gap-2"
                style={{
                  backgroundColor: COLORS.updateBtn,
                  color: "#fff",
                }}
                onMouseOver={(e) =>
                  (e.currentTarget.style.backgroundColor = COLORS.updateBtnHover)
                }
                onMouseOut={(e) =>
                  (e.currentTarget.style.backgroundColor = COLORS.updateBtn)
                }
              >
                <RefreshCw className="w-4 h-4" />
                {updateLoading ? "Updating..." : "Update QR"}
              </button>
            </div>
          )}

          {/* Status Messages */}
          {(uploadSuccess || updateSuccess) && (
            <p className="mt-2 font-medium text-center text-green-600">
              {uploadSuccess || updateSuccess}
            </p>
          )}
          {(uploadError || updateError) && (
            <p className="mt-2 font-medium text-center text-red-600">
              {uploadError || updateError}
            </p>
          )}
        </div>

        {/* Right Section - Preview */}
        <div className="flex-1 flex flex-col items-center justify-center gap-2">
          {qrCodeUrl ? (
            <div className="p-3 bg-white/80 border border-blue-100 rounded-xl shadow-inner w-full flex justify-center items-center transition-transform duration-300 hover:scale-105">
              <img
                src={qrCodeUrl}
                alt="Selected QR Code"
                className="object-contain w-48 h-48 sm:w-56 sm:h-56 rounded-lg shadow-md transition-transform duration-300 hover:scale-105"
              />
            </div>
          ) : (
            <p className="text-gray-400 italic text-center text-sm">
              No QR code selected yet.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
