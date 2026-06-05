export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 to-purple-100 p-8">
      <div className="max-w-3xl mx-auto space-y-8">
        <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 text-center">
          Privacy Policy
        </h1>
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 space-y-8 shadow-lg">
          <p className="text-gray-600">
            {`This privacy policy applies to all mobile applications (hereby referred to as "Application" or
            "Applications") published by RandCode Labs (hereby referred to as "Service Provider") as Free
            or Freemium services. This service is intended for use "AS IS".`}
          </p>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-indigo-600">
              Information Collection and Usage
            </h2>
            <p className="text-gray-600">
              Depending on the Application, the Service Provider may collect the following types of information:
            </p>
            <ul className="list-disc list-inside text-gray-600 ml-4 space-y-1">
              <li>
                <span className="font-medium">Account information</span> — email address and password, or
                identity information when you sign in via a third-party provider such as Google or Apple.
              </li>
              <li>
                <span className="font-medium">User-generated content</span> — any text, photos, or other
                data you voluntarily enter or upload while using the Application.
              </li>
              <li>
                <span className="font-medium">Preferences and settings</span> — your in-app configuration
                choices, stored locally on your device and/or synced to our servers.
              </li>
              <li>
                <span className="font-medium">Usage data</span> — basic information about how you interact
                with the Application, if analytics are enabled for that Application.
              </li>
            </ul>
            <p className="text-gray-600">
              Some Applications may operate without requiring an account, in which case no personal
              information is collected unless you choose to provide it.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-indigo-600">
              Location Information
            </h2>
            <p className="text-gray-600">
              Applications do not collect precise GPS location data from your mobile device unless
              a specific feature of the Application requires it and you have explicitly granted location
              permission. Any location use will be disclosed within the Application itself.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-indigo-600">
              Device Storage
            </h2>
            <p className="text-gray-600">
              Applications may store data locally on your device (such as cached content, preferences,
              or offline queues) to improve performance and enable offline functionality. This data is
              protected by your device&apos;s own security mechanisms.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-indigo-600">
              Third-Party Access
            </h2>
            <p className="text-gray-600">
              Depending on the Application, the Service Provider may share data with trusted third-party
              service providers to deliver core functionality. These may include:
            </p>
            <ul className="list-disc list-inside text-gray-600 ml-4 space-y-2">
              <li>
                <span className="font-medium">Cloud infrastructure providers</span> — for authentication,
                database storage, and file storage (e.g., Supabase).
              </li>
              <li>
                <span className="font-medium">Subscription and payment providers</span> — for managing
                in-app purchases and entitlements (e.g., RevenueCat, Apple App Store, Google Play).
              </li>
              <li>
                <span className="font-medium">Identity providers</span> — if you sign in via Google or
                Apple, your identity is verified through those providers.
              </li>
              <li>
                <span className="font-medium">Analytics providers</span> — if enabled for a specific
                Application, to understand usage patterns and improve the service.
              </li>
            </ul>
            <p className="text-gray-600">
              The Service Provider does not sell your personal information to third parties. Data shared
              with service providers is limited to what is necessary to deliver the Application&apos;s features.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-indigo-600">
              Data Retention and Deletion
            </h2>
            <p className="text-gray-600">
              Your data is retained for as long as you maintain an active account or as required by law.
              If you wish to delete your account and all associated data, please contact the Service Provider
              at the email address below. Upon confirmed deletion, your data will be permanently removed
              from our servers. Locally cached data on your device may remain until you uninstall the
              Application.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-indigo-600">
              {`Children's Privacy`}
            </h2>
            <p className="text-gray-600">
              {`Our Applications are not directed to children under the age of 13, and the Service Provider
              does not knowingly collect personal information from children under 13. You must be at least
              16 years of age to consent to the processing of your personally identifiable information in
              your country. If you believe a child has provided personal information through an Application,
              please contact the Service Provider so the data can be removed.`}
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-indigo-600">
              Security
            </h2>
            <p className="text-gray-600">
              The Service Provider takes reasonable measures to protect your data, including industry-standard
              encryption for data in transit (HTTPS/TLS) and at rest where applicable. However, no method of
              electronic transmission or storage is 100% secure, and the Service Provider cannot guarantee
              absolute security.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-indigo-600">
              Changes to This Policy
            </h2>
            <p className="text-gray-600">
              This Privacy Policy may be updated from time to time for any reason. The Service Provider will
              notify you of any changes by updating this page. You are advised to consult this Privacy Policy
              regularly for any changes, as continued use of any Application constitutes acceptance of the
              updated policy.
            </p>
            <p className="text-sm text-gray-500 italic">
              This privacy policy is effective as of 2026-06-05
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-indigo-600">
              Contact Us
            </h2>
            <p className="text-gray-600">
              If you have any questions regarding privacy while using our Applications, or wish to request
              data deletion, please contact the Service Provider via email at{' '}
              <a href="mailto:randcodelabs@gmail.com" className="text-indigo-600 hover:text-indigo-800 transition-colors">
                randcodelabs@gmail.com
              </a>
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
