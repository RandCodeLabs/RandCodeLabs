export default function TermsAndConditions() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 to-purple-100 p-8">
      <div className="max-w-3xl mx-auto space-y-8">
        <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 text-center">
          Terms & Conditions
        </h1>
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 space-y-8 shadow-lg">
          <p className="text-gray-600">
            {`These terms and conditions apply to the FriendZones app (hereby referred to as "Application") 
            for mobile devices that was created by RandCode Labs (hereby referred to as "Service Provider") 
            as a Freemium service.`}
          </p>

          <section className="space-y-4">
            <p className="text-gray-600">
              Upon downloading or utilizing the Application, you are automatically agreeing to the following terms. 
              It is strongly advised that you thoroughly read and understand these terms prior to using the Application. 
              Unauthorized copying, modification of the Application, any part of the Application, or our trademarks 
              is strictly prohibited. Any attempts to extract the source code of the Application, translate the 
              Application into other languages, or create derivative versions are not permitted. All trademarks, 
              copyrights, database rights, and other intellectual property rights related to the Application remain 
              the property of the Service Provider.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-indigo-600">
              Third-Party Services
            </h2>
            <p className="text-gray-600">
              The Application utilizes third-party services that have their own Terms and Conditions. 
              Below are the links to the Terms and Conditions of the third-party service providers used by the Application:
            </p>
            <ul className="list-disc list-inside text-gray-600 ml-4">
              <li>
                <a href="https://policies.google.com/terms" 
                   target="_blank" 
                   rel="noopener noreferrer"
                   className="text-indigo-600 hover:text-indigo-800 transition-colors">
                  Google Play Services
                </a>
              </li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-indigo-600">
              Service Usage and Limitations
            </h2>
            <p className="text-gray-600">
              The Application requires an active internet connection to function properly. The Service Provider 
              cannot be held responsible if the Application does not function at full capacity due to lack of 
              access to Wi-Fi or if you have exhausted your data allowance. Users are responsible for any charges 
              incurred from their mobile provider for data usage.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-indigo-600">
              Updates and Modifications
            </h2>
            <p className="text-gray-600">
              The Service Provider may update the application at any time and may modify these terms and conditions. 
              You agree to accept updates to the application when offered. The Service Provider reserves the right 
              to cease providing the application and terminate its use at any time without notice.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-indigo-600">
              Changes to Terms and Conditions
            </h2>
            <p className="text-gray-600">
              The Service Provider may periodically update these Terms and Conditions. You are advised to review 
              this page regularly for any changes. The Service Provider will notify you of any changes by posting 
              the new Terms and Conditions on this page.
            </p>
            <p className="text-sm text-gray-500 italic">
              These terms and conditions are effective as of 2025-01-22
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-indigo-600">
              Contact Us
            </h2>
            <p className="text-gray-600">
              If you have any questions or suggestions about the Terms and Conditions, please contact the 
              Service Provider at{' '}
              <a href="mailto:randcodelabs@gmail.com" 
                 className="text-indigo-600 hover:text-indigo-800 transition-colors">
                randcodelabs@gmail.com
              </a>
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
