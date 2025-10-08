'use client';

import { useState, useRef, useEffect } from 'react';
import CanvasComponent from '@/components/Canvas';

export default function Home() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDrawing, setIsDrawing] = useState(false);
  const [brushSize, setBrushSize] = useState(5);
  const [brushColor, setBrushColor] = useState('#000000');
  const [canvasBackground, setCanvasBackground] = useState('#ffffff');

  // Handle window resize to adjust canvas
  useEffect(() => {
    const handleResize = () => {
      // Canvas will be handled by the Canvas component itself
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const exportCanvas = (format: 'png' | 'jpeg' | 'webp') => {
    const canvas = document.getElementById('drawing-canvas') as HTMLCanvasElement;
    if (!canvas) return;
    
    // Create a temporary canvas to handle high DPI properly for export
    const tempCanvas = document.createElement('canvas');
    const dpr = window.devicePixelRatio || 1;
    tempCanvas.width = canvas.width / dpr;
    tempCanvas.height = canvas.height / dpr;
    
    const tempCtx = tempCanvas.getContext('2d');
    if (tempCtx) {
      // Draw the current canvas content to the temporary canvas at normal size
      tempCtx.drawImage(canvas, 0, 0, tempCanvas.width, tempCanvas.height);
      
      const link = document.createElement('a');
      link.download = `canvas.${format}`;
      // For JPEG, use quality of 0.9, for others use maximum quality
      link.href = tempCanvas.toDataURL(`image/${format}`, format === 'jpeg' ? 0.9 : 1.0);
      link.click();
    }
  };

  return (
    <div className="flex flex-col h-screen">
      {/* Mobile Menu Bar - Only visible on mobile */}
      <div className="mobile-menu">
        <div className="flex justify-between items-center">
          <h1 className="text-lg font-bold">AI Canvas</h1>
          <button 
            className="mobile-menu-btn" 
            onClick={toggleMobileMenu}
          >
            Menu
          </button>
        </div>
        
        {/* Mobile Menu Content */}
        {isMobileMenuOpen && (
          <div className="mt-4 p-4 border-t">
            <div className="mb-4">
              <label className="block mb-1">Brush Size:</label>
              <input 
                type="range" 
                min="1" 
                max="50" 
                value={brushSize} 
                onChange={(e) => setBrushSize(parseInt(e.target.value))}
                className="w-full"
              />
              <span>{brushSize}px</span>
            </div>
            
            <div className="mb-4">
              <label className="block mb-1">Brush Color:</label>
              <input 
                type="color" 
                value={brushColor} 
                onChange={(e) => setBrushColor(e.target.value)}
                className="w-full h-10"
              />
            </div>
            
            <div className="mb-4">
              <label className="block mb-1">Background:</label>
              <input 
                type="color" 
                value={canvasBackground} 
                onChange={(e) => setCanvasBackground(e.target.value)}
                className="w-full h-10"
              />
            </div>
            
            <div className="mb-4">
              <button 
                className="btn bg-blue text-white mr-2"
                onClick={() => exportCanvas('png')}
              >
                Export PNG
              </button>
              <button 
                className="btn bg-blue text-white mr-2"
                onClick={() => exportCanvas('jpeg')}
              >
                Export JPEG
              </button>
              <button 
                className="btn bg-blue text-white"
                onClick={() => exportCanvas('webp')}
              >
                Export WebP
              </button>
            </div>
            
            <button 
              className="btn bg-red text-white w-full"
              onClick={() => {
                const canvas = document.getElementById('drawing-canvas') as HTMLCanvasElement;
                if (canvas) {
                  const ctx = canvas.getContext('2d');
                  if (ctx) {
                    ctx.fillStyle = canvasBackground;
                    ctx.fillRect(0, 0, canvas.width, canvas.height);
                  }
                }
              }}
            >
              Clear Canvas
            </button>
          </div>
        )}
      </div>
      
      {/* Desktop Sidebar - Hidden on mobile */}
      <div className="sidebar">
        <h2 className="text-xl font-bold mb-6">AI Canvas</h2>
        
        <div className="mb-4">
          <label className="block mb-1">Brush Size:</label>
          <input 
            type="range" 
            min="1" 
            max="50" 
            value={brushSize} 
            onChange={(e) => setBrushSize(parseInt(e.target.value))}
            className="w-full"
          />
          <span>{brushSize}px</span>
        </div>
        
        <div className="mb-4">
          <label className="block mb-1">Brush Color:</label>
          <input 
            type="color" 
            value={brushColor} 
            onChange={(e) => setBrushColor(e.target.value)}
            className="w-full h-10"
          />
        </div>
        
        <div className="mb-4">
          <label className="block mb-1">Background:</label>
          <input 
            type="color" 
            value={canvasBackground} 
            onChange={(e) => setCanvasBackground(e.target.value)}
            className="w-full h-10"
          />
        </div>
        
        <div className="mb-4">
          <button 
            className="btn bg-blue text-white w-full mb-2"
            onClick={() => exportCanvas('png')}
          >
            Export PNG
          </button>
          <button 
            className="btn bg-blue text-white w-full mb-2"
            onClick={() => exportCanvas('jpeg')}
          >
            Export JPEG
          </button>
          <button 
            className="btn bg-blue text-white w-full mb-2"
            onClick={() => exportCanvas('webp')}
          >
            Export WebP
          </button>
        </div>
        
        <button 
          className="btn bg-red text-white w-full"
          onClick={() => {
            const canvas = document.getElementById('drawing-canvas') as HTMLCanvasElement;
            if (canvas) {
              const ctx = canvas.getContext('2d');
              if (ctx) {
                ctx.fillStyle = canvasBackground;
                ctx.fillRect(0, 0, canvas.width, canvas.height);
              }
            }
          }}
        >
          Clear Canvas
        </button>
      </div>
      
      {/* Main Content Area with Canvas */}
      <div className="main-content">
        <div className="canvas-container">
          <CanvasComponent 
            brushSize={brushSize} 
            brushColor={brushColor} 
            backgroundColor={canvasBackground}
            isDrawing={isDrawing}
            setIsDrawing={setIsDrawing}
          />
        </div>
      </div>
    </div>
  );
}