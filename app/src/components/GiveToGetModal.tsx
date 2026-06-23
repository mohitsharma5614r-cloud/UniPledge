import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, UploadCloud, FileText, CheckCircle2, ShieldAlert } from 'lucide-react';
import { useUnlock } from '@/context/UnlockContext';

export function GiveToGetModal() {
  const { showUnlockModal, setShowUnlockModal, unlockSecrets } = useUnlock();
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [success, setSuccess] = useState(false);

  if (!showUnlockModal) return null;

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') setDragActive(true);
    else if (e.type === 'dragleave') setDragActive(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const handleSimulateUpload = () => {
    if (!file) return;
    setUploading(true);
    // Simulate AI verification
    setTimeout(() => {
      setUploading(false);
      setSuccess(true);
      setTimeout(() => {
        unlockSecrets();
        setSuccess(false);
        setFile(null);
      }, 1500);
    }, 2000);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
        <motion.div 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          onClick={() => !uploading && setShowUnlockModal(false)}
        />
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl"
          style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border)' }}
        >
          {/* Header */}
          <div className="p-6 pb-0">
            <button 
              onClick={() => !uploading && setShowUnlockModal(false)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center transition-colors hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>
            <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center mb-4">
              <ShieldAlert className="w-6 h-6 text-blue-500" />
            </div>
            <h2 className="text-2xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
              Unlock Consultant Secrets
            </h2>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              We are building the world's most powerful open-source database for international students. To unlock the hidden tips for this university, you must contribute your own successful SOP or Offer Letter to the network.
            </p>
          </div>

          {/* Upload Area */}
          <div className="p-6">
            {!success ? (
              <div 
                onDragEnter={handleDrag} onDragLeave={handleDrag} onDragOver={handleDrag} onDrop={handleDrop}
                className={"relative flex flex-col items-center justify-center w-full p-8 border-2 border-dashed rounded-2xl transition-all " + (dragActive ? "border-blue-500 bg-blue-500/5" : "border-gray-300 dark:border-gray-700 hover:border-gray-400 dark:hover:border-gray-600")}
              >
                {file ? (
                  <div className="flex flex-col items-center">
                    <div className="w-16 h-16 rounded-full bg-blue-500/10 flex items-center justify-center mb-3">
                      <FileText className="w-8 h-8 text-blue-500" />
                    </div>
                    <p className="text-sm font-semibold text-center mb-1" style={{ color: 'var(--text-primary)' }}>{file.name}</p>
                    <p className="text-xs text-gray-500 mb-6">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                    
                    <button 
                      onClick={handleSimulateUpload} disabled={uploading}
                      className="w-full py-3 px-6 rounded-xl text-white font-medium flex items-center justify-center gap-2 transition-transform active:scale-95 disabled:opacity-70"
                      style={{ backgroundColor: 'var(--primary-color)' }}
                    >
                      {uploading ? (
                        <>
                          <div className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                          Verifying Document...
                        </>
                      ) : (
                        'Upload & Unlock'
                      )}
                    </button>
                  </div>
                ) : (
                  <>
                    <UploadCloud className="w-10 h-10 text-gray-400 mb-3" />
                    <p className="text-sm font-medium mb-1" style={{ color: 'var(--text-primary)' }}>Drag & drop your document</p>
                    <p className="text-xs text-gray-500 mb-4 text-center">Support for PDF, DOCX (Max 10MB)<br/>Personal info is automatically redacted by AI.</p>
                    <label className="cursor-pointer py-2 px-4 rounded-lg text-sm font-medium border transition-colors hover:bg-gray-50 dark:hover:bg-gray-800" style={{ borderColor: 'var(--border)', color: 'var(--text-primary)' }}>
                      Browse Files
                      <input type="file" className="hidden" accept=".pdf,.doc,.docx" onChange={(e) => e.target.files && setFile(e.target.files[0])} />
                    </label>
                  </>
                )}
              </div>
            ) : (
              <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="flex flex-col items-center justify-center py-8">
                <div className="w-20 h-20 rounded-full bg-green-500/10 flex items-center justify-center mb-4">
                  <CheckCircle2 className="w-10 h-10 text-green-500" />
                </div>
                <h3 className="text-xl font-bold mb-1" style={{ color: 'var(--text-primary)' }}>Access Granted!</h3>
                <p className="text-sm text-center" style={{ color: 'var(--text-secondary)' }}>Your document is verified. All consultant secrets are now unlocked globally.</p>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
