import { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, FileText, X, AlertCircle, CheckCircle, Loader2 } from 'lucide-react';

export default function FileUpload({ onFileUpload }) {
  const [uploadStatus, setUploadStatus] = useState('idle'); // 'idle', 'uploading', 'success', 'error'
  const [uploadedFile, setUploadedFile] = useState(null);
  const [error, setError] = useState('');

  const onDrop = useCallback(async (acceptedFiles, rejectedFiles) => {
    if (rejectedFiles.length > 0) {
      setError('Please upload a valid PDF file (max 10MB)');
      setUploadStatus('error');
      return;
    }

    const file = acceptedFiles[0];
    if (!file) return;

    setUploadedFile(file);
    setUploadStatus('uploading');
    setError('');

    try {
      const formData = new FormData();
      formData.append('pdf', file);

      const response = await fetch('/api/upload-pdf', {
        method: 'POST',
        body: formData,
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setUploadStatus('success');
        onFileUpload(result);
      } else {
        throw new Error(result.error || 'Upload failed');
      }
    } catch (error) {
      console.error('Upload error:', error);
      setError(error.message || 'Failed to upload file');
      setUploadStatus('error');
    }
  }, [onFileUpload]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf']
    },
    maxSize: 10 * 1024 * 1024, // 10MB
    multiple: false
  });

  const removeFile = () => {
    setUploadedFile(null);
    setUploadStatus('idle');
    setError('');
  };

  return (
    <div className="max-w-2xl mx-auto">
      {uploadStatus === 'idle' && (
        <div
          {...getRootProps()}
          className={`relative border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer transition-all duration-300 ${
            isDragActive
              ? 'border-blue-400 bg-blue-50 scale-105'
              : 'border-gray-300 hover:border-blue-400 hover:bg-blue-50/50'
          }`}
        >
          <input {...getInputProps()} />
          
          <div className="space-y-6">
            <div className={`w-20 h-20 mx-auto rounded-full flex items-center justify-center transition-all duration-300 ${
              isDragActive 
                ? 'bg-blue-500 scale-110' 
                : 'bg-gradient-to-r from-blue-500 to-purple-500 hover:scale-110'
            }`}>
              <Upload className="h-10 w-10 text-white" />
            </div>
            
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                {isDragActive ? 'Drop your PDF here' : 'Upload your LinkedIn PDF'}
              </h3>
              <p className="text-gray-600 mb-4">
                Drag and drop your resume PDF, or click to browse
              </p>
              <div className="inline-flex items-center px-4 py-2 bg-gray-100 rounded-lg text-sm text-gray-600">
                <FileText className="h-4 w-4 mr-2" />
                PDF files only, max 10MB
              </div>
            </div>
            
            <button
              type="button"
              className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 font-semibold"
            >
              Choose File
            </button>
          </div>
          
          {/* Animated background elements */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-2xl">
            <div className={`absolute -top-4 -right-4 w-24 h-24 bg-blue-200 rounded-full opacity-20 transition-transform duration-500 ${isDragActive ? 'scale-150' : ''}`}></div>
            <div className={`absolute -bottom-4 -left-4 w-32 h-32 bg-purple-200 rounded-full opacity-20 transition-transform duration-700 ${isDragActive ? 'scale-125' : ''}`}></div>
          </div>
        </div>
      )}

      {uploadStatus === 'uploading' && (
        <div className="bg-white rounded-2xl border-2 border-blue-200 p-8 text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <Loader2 className="h-8 w-8 text-white animate-spin" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Uploading your PDF</h3>
          <p className="text-gray-600 mb-4">Please wait while we process your resume...</p>
          
          {uploadedFile && (
            <div className="inline-flex items-center px-4 py-2 bg-blue-50 rounded-lg text-sm text-blue-700">
              <FileText className="h-4 w-4 mr-2" />
              {uploadedFile.name}
            </div>
          )}
        </div>
      )}

      {uploadStatus === 'error' && (
        <div className="bg-white rounded-2xl border-2 border-red-200 p-8 text-center">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <AlertCircle className="h-8 w-8 text-red-500" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Upload Failed</h3>
          <p className="text-red-600 mb-6">{error}</p>
          
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={removeFile}
              className="px-6 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors font-medium"
            >
              Try Again
            </button>
            <button
              onClick={() => window.open('https://www.linkedin.com/help/linkedin/answer/a566286', '_blank')}
              className="px-6 py-3 border border-blue-300 text-blue-600 rounded-xl hover:bg-blue-50 transition-colors font-medium"
            >
              How to Export from LinkedIn
            </button>
          </div>
        </div>
      )}

      {uploadStatus === 'success' && uploadedFile && (
        <div className="bg-white rounded-2xl border-2 border-green-200 p-8 text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="h-8 w-8 text-green-500" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Upload Successful!</h3>
          <p className="text-gray-600 mb-6">Your PDF has been uploaded and is being processed...</p>
          
          <div className="flex items-center justify-center space-x-4 p-4 bg-green-50 rounded-xl">
            <FileText className="h-5 w-5 text-green-600" />
            <span className="text-green-700 font-medium">{uploadedFile.name}</span>
            <button
              onClick={removeFile}
              className="p-1 hover:bg-green-200 rounded-full transition-colors"
            >
              <X className="h-4 w-4 text-green-600" />
            </button>
          </div>
        </div>
      )}

      {/* Tips Section */}
      <div className="mt-8 p-6 bg-white rounded-xl border border-gray-200">
        <h4 className="font-semibold text-gray-900 mb-3">💡 Tips for best results:</h4>
        <ul className="space-y-2 text-sm text-gray-600">
          <li className="flex items-start space-x-2">
            <span className="text-blue-500 mt-1">•</span>
            <span>Export your resume directly from LinkedIn (Profile → More → Save to PDF)</span>
          </li>
          <li className="flex items-start space-x-2">
            <span className="text-blue-500 mt-1">•</span>
            <span>Make sure your LinkedIn profile is complete and up-to-date</span>
          </li>
          <li className="flex items-start space-x-2">
            <span className="text-blue-500 mt-1">•</span>
            <span>Include all sections: experience, education, skills, and projects</span>
          </li>
        </ul>
      </div>
    </div>
  );
}
