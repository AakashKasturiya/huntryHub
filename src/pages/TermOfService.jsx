import React from 'react'

export const TermOfService = () => {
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
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold text-gray-900">Terms of Service</h2>
      <div className="space-y-4 text-gray-600">
        <p>Last updated: {getLastUpdatedDate()}</p>
        <p>Please read these Terms of Service carefully before using our service.</p>
        <h3 className="text-lg font-medium text-gray-900 mt-6">1. Agreement to Terms</h3>
        <p>By accessing or using our service, you agree to be bound by these Terms. If you disagree with any part of the
          terms, then you may not access our service.</p>
        <h3 className="text-lg font-medium text-gray-900 mt-6">2. Intellectual Property</h3>
        <p>The service and its original content, features, and functionality are and will remain the exclusive property
          of our company and its licensors.</p>
        <h3 className="text-lg font-medium text-gray-900 mt-6">3. User Accounts</h3>
        <p>When you create an account with us, you must provide information that is accurate, complete, and current at
          all times. Failure to do so constitutes a breach of the Terms, which may result in immediate termination of
          your account on our service.</p>
        <h3 className="text-lg font-medium text-gray-900 mt-6">4. Content</h3>
        <p>Our service allows you to post, link, store, share and otherwise make available certain information, text,
          graphics, or other material. You are responsible for the content that you post to the service.</p>
        <h3 className="text-lg font-medium text-gray-900 mt-6">5. Links To Other Websites</h3>
        <p>Our service may contain links to third-party websites or services that are not owned or controlled by us. We
          have no control over, and assume no responsibility for, the content, privacy policies, or practices of any
          third-party websites or services.</p>
      </div>
    </div>
  </div>
</main>
)
}