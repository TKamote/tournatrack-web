import Link from "next/link";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-sm border-b border-slate-200 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <Link href="/" className="text-2xl font-bold text-slate-800">
              TournaTrack
            </Link>
            <div className="flex gap-6">
              <Link href="/" className="text-slate-700 hover:text-slate-900 font-medium">
                Home
              </Link>
              <Link href="/privacy" className="text-slate-700 hover:text-slate-900 font-medium">
                Privacy Policy
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          <h1 className="text-4xl font-bold text-slate-900 mb-8">
            Privacy Policy
          </h1>

          <p className="text-slate-600 mb-6">
            <strong>Last Updated:</strong> {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>

          <div className="prose prose-slate max-w-none">
            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-slate-800 mb-4">
                1. Introduction
              </h2>
              <p className="text-slate-600 mb-4">
                Welcome to TournaTrack. We are committed to protecting your privacy and ensuring you have a positive experience 
                when using our mobile application. This Privacy Policy explains how we collect, use, and safeguard your information.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-slate-800 mb-4">
                2. Information We Collect
              </h2>
              <p className="text-slate-600 mb-4">
                TournaTrack is designed with privacy in mind. We collect minimal information:
              </p>
              <ul className="list-disc pl-6 text-slate-600 space-y-2 mb-4">
                <li>
                  <strong>Tournament Data:</strong> Player names, match results, and bracket information that you enter 
                  into the app. This data is stored locally on your device and is not transmitted to our servers.
                </li>
                <li>
                  <strong>Usage Data:</strong> We may collect anonymous usage statistics to improve the app experience, 
                  such as which features are used most frequently. This data is aggregated and cannot identify you personally.
                </li>
                <li>
                  <strong>Device Information:</strong> Basic device information (device type, operating system version) 
                  may be collected to ensure app compatibility and performance.
                </li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-slate-800 mb-4">
                3. How We Use Your Information
              </h2>
              <p className="text-slate-600 mb-4">
                We use the information we collect to:
              </p>
              <ul className="list-disc pl-6 text-slate-600 space-y-2 mb-4">
                <li>Provide and maintain the tournament management functionality</li>
                <li>Improve and optimize the app's performance and user experience</li>
                <li>Fix bugs and address technical issues</li>
                <li>Analyze usage patterns to enhance features</li>
              </ul>
              <p className="text-slate-600">
                <strong>Important:</strong> Your tournament data (player names, match results) remains on your device 
                and is never shared with third parties or transmitted to our servers.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-slate-800 mb-4">
                4. Data Storage and Security
              </h2>
              <p className="text-slate-600 mb-4">
                All tournament data is stored locally on your device. We do not maintain servers that store your personal 
                tournament information. This means:
              </p>
              <ul className="list-disc pl-6 text-slate-600 space-y-2 mb-4">
                <li>Your data stays on your device</li>
                <li>No account or login is required</li>
                <li>Your privacy is protected by design</li>
                <li>If you delete the app, your data is removed from your device</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-slate-800 mb-4">
                5. Third-Party Services
              </h2>
              <p className="text-slate-600 mb-4">
                TournaTrack may use third-party services for:
              </p>
              <ul className="list-disc pl-6 text-slate-600 space-y-2 mb-4">
                <li>
                  <strong>App Store Distribution:</strong> When you download the app through the Apple App Store, 
                  Apple's privacy policies apply to the download process.
                </li>
                <li>
                  <strong>Analytics:</strong> We may use anonymous analytics services to understand app usage patterns. 
                  These services do not collect personally identifiable information.
                </li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-slate-800 mb-4">
                6. Children's Privacy
              </h2>
              <p className="text-slate-600 mb-4">
                TournaTrack is suitable for users of all ages. Since we do not collect personal information or require 
                account registration, the app is safe for children to use. All data remains on the device and is not 
                transmitted to external servers.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-slate-800 mb-4">
                7. Your Rights
              </h2>
              <p className="text-slate-600 mb-4">
                Since your tournament data is stored locally on your device, you have full control:
              </p>
              <ul className="list-disc pl-6 text-slate-600 space-y-2 mb-4">
                <li>You can delete tournament data at any time by deleting the app</li>
                <li>You can clear app data through your device settings</li>
                <li>You are not required to provide any personal information</li>
                <li>You can use the app without creating an account</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-slate-800 mb-4">
                8. Changes to This Privacy Policy
              </h2>
              <p className="text-slate-600 mb-4">
                We may update this Privacy Policy from time to time. We will notify you of any changes by posting the 
                new Privacy Policy on this page and updating the "Last Updated" date. You are advised to review this 
                Privacy Policy periodically for any changes.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-slate-800 mb-4">
                9. No Ads Policy
              </h2>
              <p className="text-slate-600 mb-4">
                TournaTrack is completely free and contains no advertisements. We do not display ads, collect data for 
                advertising purposes, or share information with advertisers.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-slate-800 mb-4">
                10. Contact Us
              </h2>
              <p className="text-slate-600 mb-4">
                If you have any questions about this Privacy Policy, please contact us through:
              </p>
              <ul className="list-disc pl-6 text-slate-600 space-y-2">
                <li>App Store: Leave a review or contact us through the App Store</li>
                <li>Email: [Your contact email if available]</li>
              </ul>
            </section>

            <div className="mt-12 pt-8 border-t border-slate-200">
              <p className="text-sm text-slate-500">
                By using TournaTrack, you agree to the terms of this Privacy Policy. If you do not agree with this policy, 
                please do not use the app.
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-12 py-8 text-center text-slate-600 border-t border-slate-200">
          <div className="flex gap-6 justify-center">
            <Link href="/" className="hover:text-slate-900">
              Home
            </Link>
            <Link href="/privacy" className="hover:text-slate-900">
              Privacy Policy
            </Link>
          </div>
        </footer>
      </div>
    </div>
  );
}

