import React, { useEffect, useState } from "react";

export default function DownloadButton({
  downloadUrl,
  templateKey,
  label = "Download Free",
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    fetch(`/api/download?templateKey=${templateKey}`)
      .then((res) => res.json())
      .then((data) => setCount(data.count || 0));
  }, [templateKey]);

  const handleDownload = async () => {
    setCount((prev) => prev + 1); // optimistic update
    await fetch("/api/download", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ templateKey }),
    });
    window.open(downloadUrl, "_blank"); // open download
  };

  return (
    <div className="download_section">
      <button onClick={handleDownload}>{label}</button>
      <p>Downloads: {count}</p>
    </div>
  );
}
