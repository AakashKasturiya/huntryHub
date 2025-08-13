import React from 'react'

export const PrivacyPolicy = () => {
const getLastUpdatedDate = () => {
const date = new Date();
date.setDate(date.getDate() - 2); // 2 days before

return date.toLocaleDateString('en-US', {
year: 'numeric',
month: 'long',
day: 'numeric',
});
};

return (
<main className="w-full min-h-screen bg-gray-50 py-12">
  <div className="max-w-4xl mx-auto px-4">
    <div className="space-y-12">
      <div className="space-y-6">
        <h2 className="text-2xl font-semibold text-gray-900">Privacy Policy</h2>
        <div className="space-y-4 text-gray-600">
          <p>Last updated: {getLastUpdatedDate()}</p>
          <p>We respect your privacy and are committed to protecting your personal data. This privacy policy will inform
            you about how we look after your personal data when you visit our website and tell you about your privacy
            rights and how the law protects you.</p>
          <h3 className="text-lg font-medium text-gray-900 mt-6">Information We Collect</h3>
          <p>We collect several different types of information for various purposes to provide and improve our service
            to you:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Personal identification information (Name, email address, phone number)</li>
            <li>Usage data (How you interact with our service)</li>
            <li>Cookies and tracking data</li>
          </ul>
          <h3 className="text-lg font-medium text-gray-900 mt-6">How We Use Your Information</h3>
          <p>We use the collected data for various purposes:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>To provide and maintain our service</li>
            <li>To notify you about changes to our service</li>
            <li>To provide customer support</li>
            <li>To gather analysis or valuable information to improve our service</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</main>
)
}