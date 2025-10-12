import React, { useEffect, useState } from "react";

export default function DownloadButton({
  downloadUrl,
  templateKey,
  label = "Download Free",
}) {
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCount = async () => {
      try {
        // Make sure templateKey is properly passed
        console.log("Fetching count for templateKey:", templateKey);

        const res = await fetch(
          `/api/download?templateKey=${encodeURIComponent(templateKey)}`
        );

        // Check if response is JSON
        const contentType = res.headers.get("content-type");
        if (!contentType || !contentType.includes("application/json")) {
          const text = await res.text();
          throw new Error(`Expected JSON but got: ${text.substring(0, 100)}`);
        }

        const data = await res.json();
        setCount(data.count || 0);
      } catch (err) {
        console.error("Error fetching count:", err);
        setError("Failed to load download count");
      }
    };

    if (templateKey) {
      // Only fetch if templateKey exists
      fetchCount();
    }
  }, [templateKey]);

  const handleDownload = async () => {
    setLoading(true);
    setError(null);

    try {
      // Optimistic update
      setCount((prev) => prev + 1);

      const response = await fetch("/api/download", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ templateKey }),
      });

      if (!response.ok) {
        throw new Error("Failed to update count");
      }

      const data = await response.json();
      setCount(data.count); // Use actual count from server

      // Open download in new tab
      window.open(downloadUrl, "_blank");
    } catch (err) {
      console.error("Error updating count:", err);
      setError("Failed to update download count");
      // Revert optimistic update on error
      setCount((prev) => prev - 1);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="download_section">
      <button onClick={handleDownload} disabled={loading}>
        {loading ? "Downloading..." : label}
      </button>
      <p>Downloads: {count}</p>
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}
