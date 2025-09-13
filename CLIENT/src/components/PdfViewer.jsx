import React, { useEffect, useRef, useState } from 'react';
import * as pdfjsLib from 'pdfjs-dist';

// Set the workerSrc for PDF.js to a specific stable version.
// The version 3.11.174 is a stable and commonly available version on jsDelivr.
// Using a hardcoded version here because pdfjsLib.version might not align
// with standard CDN paths or might be an internal, non-CDN-mapped version.
pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js`;

const PdfViewer = ({ pdfUrl, onClose }) => {
  const canvasRef = useRef(null);
  const [numPages, setNumPages] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [pdfDoc, setPdfDoc] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const renderTaskRef = useRef(null); // New ref to store the render task

  useEffect(() => {
    const loadPdf = async () => {
      setLoading(true);
      setError(null);
      // Cancel any ongoing render task before loading a new PDF
      if (renderTaskRef.current) {
        renderTaskRef.current.cancel();
        renderTaskRef.current = null;
      }
      // Destroy previous PDF document if it exists
      if (pdfDoc) {
        pdfDoc.destroy();
        setPdfDoc(null);
      }
      setCurrentPage(1); // Reset to first page when new PDF loads

      try {
        const loadingTask = pdfjsLib.getDocument(pdfUrl);
        const pdf = await loadingTask.promise;
        setPdfDoc(pdf);
        setNumPages(pdf.numPages);
        renderPage(pdf, 1); // Render first page
      } catch (reason) {
        console.error('Error loading PDF:', reason);
        setError(new Error('Failed to load PDF. Please try again.'));
      } finally {
        setLoading(false);
      }
    };

    if (pdfUrl) {
      loadPdf();
    }

    // Cleanup function: destroy PDF document and cancel render task when component unmounts
    return () => {
      if (renderTaskRef.current) {
        renderTaskRef.current.cancel();
        renderTaskRef.current = null;
      }
      if (pdfDoc) {
        pdfDoc.destroy();
        setPdfDoc(null);
      }
    };
  }, [pdfUrl]); // Depend on pdfUrl to trigger re-load

  useEffect(() => {
    if (pdfDoc) {
      renderPage(pdfDoc, currentPage);
    }
  }, [pdfDoc, currentPage]);

  const renderPage = async (pdf, pageNumber) => {
    if (!canvasRef.current) return; // Ensure canvas is available

    // Cancel any existing render task before starting a new one on this canvas
    if (renderTaskRef.current) {
      renderTaskRef.current.cancel();
      renderTaskRef.current = null;
    }

    const page = await pdf.getPage(pageNumber);
    const viewport = page.getViewport({ scale: 1.5 });
    const canvas = canvasRef.current;
    const canvasContext = canvas.getContext('2d');
    canvas.height = viewport.height;
    canvas.width = viewport.width;

    const renderContext = {
      canvasContext,
      viewport,
    };
    
    // Store the render task
    renderTaskRef.current = page.render(renderContext);
    await renderTaskRef.current.promise; // Wait for the new render to complete
    renderTaskRef.current = null; // Clear the ref once complete
  };

  const goToNextPage = () => {
    if (currentPage < numPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const goToPrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  if (loading) return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh', // Full viewport height
      width: '100vw',  // Full viewport width
      position: 'fixed', // Cover the whole screen
      top: 0,
      left: 0,
      backgroundColor: 'rgba(255, 255, 255, 0.8)', // Semi-transparent background
      zIndex: 9999 // Ensure it's on top
    }}>
      <svg
        width="80"
        height="80"
        viewBox="0 0 100 100"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
      >
        <defs>
          <linearGradient id="gradient" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#4facfe" />
            <stop offset="100%" stop-color="#00f2fe" />
          </linearGradient>
        </defs>
        <circle
          cx="50"
          cy="50"
          r="45"
          stroke="url(#gradient)"
          stroke-width="10"
          stroke-linecap="round"
          stroke-dasharray="70 250"
          stroke-dashoffset="0"
        >
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="0 50 50"
            to="360 50 50"
            dur="1s"
            repeatCount="indefinite"
          />
        </circle>
      </svg>
    </div>
  );
  if (error) return <p style={{ color: 'red', textAlign: 'center', marginTop: '50px' }}>Error: {error.message}</p>; // Centered error message
  if (!pdfDoc) return null; // Should not happen if loading is false and no error

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', margin: '20px auto', maxWidth: '800px', backgroundColor: '#f9f9f9', borderRadius: '8px' }}>
      <button onClick={onClose} style={{ float: 'right', padding: '8px 15px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
        Close Viewer
      </button>
      <h2 style={{ marginBottom: '15px' }}>Viewing PDF</h2>
      <div style={{ textAlign: 'center', marginBottom: '15px' }}>
        <button
          onClick={goToPrevPage}
          disabled={currentPage <= 1}
          style={{ padding: '8px 15px', marginRight: '10px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
        >
          Previous
        </button>
        <span> Page {currentPage} of {numPages} </span>
        <button
          onClick={goToNextPage}
          disabled={currentPage >= numPages}
          style={{ padding: '8px 15px', marginLeft: '10px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
        >
          Next
        </button>
      </div>
      <div style={{ border: '1px solid #eee', overflow: 'auto', maxHeight: '70vh', backgroundColor: 'white' }}>
        <canvas ref={canvasRef} style={{ display: 'block', margin: '0 auto', maxWidth: '100%', height: 'auto' }}></canvas>
      </div>
    </div>
  );
};

export default PdfViewer; 