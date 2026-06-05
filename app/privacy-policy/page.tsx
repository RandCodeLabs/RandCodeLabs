export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 to-purple-100 p-8">
      <div className="max-w-3xl mx-auto space-y-8">
        <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 text-center">
          Privacy Policy
        </h1>
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 space-y-8 shadow-lg">
          <p className="text-gray-600">
            {`This privacy policy applies to the FriendZones app (hereby referred to as "Application") 
            for mobile devices that was created by RandCode Labs (hereby referred to as "Service Provider") 
            as a Freemium service. This service is intended for use "AS IS".`}
          </p>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-indigo-600">
              Information Collection and Usage
            </h2>
            <p className="text-gray-600">
              The Application does not obtain any information when you download and use it. 
              Registration is not required to use the Application.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-indigo-600">
              Location Information
            </h2>
            <p className="text-gray-600">
              This Application does not collect precise information about the location of your mobile device.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-indigo-600">
              Third Party Access
            </h2>
            <p className="text-gray-600">
              Since the Application does not collect any information, no data is shared with third parties.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-indigo-600">
              {`Children's Privacy`}
            </h2>
            <p className="text-gray-600">
              {`The Application is not used to knowingly solicit data from or market to children under the age of 13. 
              The Service Provider encourages all children to never submit any personally identifiable information 
              through the Application and/or Services. Parents and legal guardians should monitor their children's 
              Internet usage and help enforce this Policy. You must be at least 16 years of age to consent to the 
              processing of your personally identifiable information in your country.`}
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-indigo-600">
              Security
            </h2>
            <p className="text-gray-600">
              The Service Provider is concerned about safeguarding the confidentiality of your information. 
              However, since the Application does not collect any information, there is no risk of your data 
              being accessed by unauthorized individuals.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-indigo-600">
              Changes to This Policy
            </h2>
            <p className="text-gray-600">
              This Privacy Policy may be updated from time to time for any reason. The Service Provider will 
              notify you of any changes by updating this page. You are advised to consult this Privacy Policy 
              regularly for any changes, as continued use is deemed approval of all changes.
            </p>
            <p className="text-sm text-gray-500 italic">
              This privacy policy is effective as of 2025-01-22
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-indigo-600">
              Contact Us
            </h2>
            <p className="text-gray-600">
              If you have any questions regarding privacy while using the Application, or have questions 
              about the practices, please contact the Service Provider via email at{' '}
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
