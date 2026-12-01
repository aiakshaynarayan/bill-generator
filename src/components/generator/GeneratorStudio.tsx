      <main className="flex-1 overflow-y-auto">
        <PreviewCanvas
          paperFormat={paperFormat}
          zoom={zoom}
          setZoom={setZoom}
          watermark={showWatermark && watermark}
          onDownload={handleDownload}
          onPrint={handlePrint}
        >
          {renderPreview()}
        </PreviewCanvas>
      </main>
    </div>
    
    <ToastContainer toasts={toasts.map(t => ({ ...t, onClose: () => removeToast(t.id) }))} />
  );
}

const permission = checkDownloadPermission(template);
