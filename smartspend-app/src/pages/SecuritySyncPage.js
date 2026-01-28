import React, { useEffect } from "react";

const SecuritySyncPage = () => {
  useEffect(() => { document.title = "SmartSpend – Cloud Sync & Security"; }, []);

  return (
    <div className="p-10 max-w-5xl mx-auto">
      <h1 className="text-4xl font-bold text-green-700 mb-4 text-center">
        Cloud Sync & Security
      </h1>
      <p className="text-gray-600 text-lg text-center mb-8">
        Secure finance data with 256-bit encrypted cloud syncing.
      </p>

      <div className="bg-white shadow rounded-xl p-6 text-center">
        <h2 className="text-xl font-semibold mb-3">Coming Soon</h2>
        <p className="text-gray-500">
          This page will show sync status, encryption info, and login activity.
        </p>
      </div>
    </div>
  );
};

export default SecuritySyncPage;
