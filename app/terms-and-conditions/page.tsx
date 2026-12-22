export default function TermsAndConditions() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 to-purple-100 p-8">
      <div className="max-w-3xl mx-auto space-y-8">
        <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 text-center">
          Terms &amp; Conditions
        </h1>
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 space-y-8 shadow-lg">
          <p className="text-gray-600">
            {`These terms and conditions apply to all mobile applications (hereby referred to as "Application"
            or "Applications") published by RandCode Labs (hereby referred to as "Service Provider") as
            Free or Freemium services.`}
          </p>

          <section className="space-y-4">
            <p className="text-gray-600">
              Upon downloading or utilizing any Application, you are automatically agreeing to the following
              terms. It is strongly advised that you thoroughly read and understand these terms prior to use.
              Unauthorized copying or modification of any Application, any part of an Application, or our
              trademarks is strictly prohibited. Any attempts to extract source code, translate Applications
              into other languages, or create derivative versions are not permitted. All trademarks,
              copyrights, database rights, and other intellectual property rights related to our Applications
              remain the property of the Service Provider.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-indigo-600">
              Accounts and Registration
            </h2>
            <p className="text-gray-600">
              Some Applications require creating an account to access features. Where applicable, you are
              responsible for maintaining the confidentiality of your account credentials and for all
              activity that occurs under your account. You agree to provide accurate and current information
              during registration and to notify the Service Provider immediately of any unauthorized use of
              your account.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-indigo-600">
              Free and Paid Tiers
            </h2>
            <p className="text-gray-600">
              Applications may be offered as fully free, ad-supported, or Freemium with optional paid
              upgrades. Where paid tiers exist, they are managed through the Apple App Store or Google
              Play Store and may also use third-party subscription providers. The Service Provider does
              not directly process payment information.
            </p>
            <p className="text-gray-600">
              Subscriptions automatically renew unless cancelled at least 24 hours before the end of the
              current billing period. You may manage or cancel subscriptions at any time through your
              App Store or Google Play account settings. Refunds are governed by the respective store&apos;s
              refund policy.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-indigo-600">
              Finale Pass (Finale Picks)
            </h2>
            <p className="text-gray-600">
              The Finale Pass is an optional yearly subscription in Finale Picks, formerly
              Mirrorball Picks. It covers every show in the app. You can play for free without it.
            </p>
            <p className="text-gray-600">
              <strong>What it includes.</strong> The app&apos;s Finale Pass screen lists the current
              benefits. They may change as shows and features are added or removed.
            </p>
            <p className="text-gray-600">
              <strong>Price and billing.</strong> The price is shown in the app before you buy.
              Payment is charged to your Apple or Google account when you confirm the purchase. The
              Pass lasts one year and renews automatically each year at the current price for your
              subscription, unless you cancel at least 24 hours before the year ends. If the price
              of your subscription changes, Apple or Google will tell you beforehand and ask for
              your agreement where required.
            </p>
            <p className="text-gray-600">
              <strong>Cancelling.</strong> Cancel any time in your App Store or Google Play
              subscription settings. You keep the Pass until the end of the year you paid for.
              Deleting the app or your account does not cancel the subscription.
            </p>
            <p className="text-gray-600">
              <strong>Refunds.</strong> Apple and Google handle refunds under their own policies. If
              your purchase is refunded, the Pass ends right away.
            </p>
            <p className="text-gray-600">
              <strong>When a Pass ends.</strong> You keep your account, picks and the leagues you
              are already in, but the free limits apply again. A league you upgraded to a Premium
              League stays Premium until that season ends.
            </p>
            <p className="text-gray-600">
              <strong>Lifetime access.</strong> If you bought the Mirrorball Pass for Season 35, or
              were given lifetime access, you have the Finale Pass at no further cost for as long as
              Finale Picks is offered. Lifetime access belongs to your account and cannot be sold or
              transferred.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-indigo-600">
              User Content
            </h2>
            <p className="text-gray-600">
              Some Applications allow you to create, upload, or submit content. You represent and warrant
              that you have the right to submit such content and that it does not violate any applicable
              laws or the rights of any third party. The Service Provider does not claim ownership of your
              content but reserves the right to remove content that violates these terms.
            </p>
            <p className="text-gray-600">
              You agree not to use any Application to store or transmit content that is illegal, harmful,
              harassing, defamatory, or otherwise objectionable. The Service Provider has zero tolerance
              for such content or for abusive users.
            </p>
            <p className="text-gray-600">
              Applications that include messaging, chat, or other features for communicating with other
              users let you report objectionable content and block abusive users directly within the
              Application. The Service Provider may remove any content, and may suspend or terminate the
              account of any user, that violates this policy, at its sole discretion and without prior
              notice.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-indigo-600">
              Third-Party Services
            </h2>
            <p className="text-gray-600">
              Applications may utilize third-party services that have their own Terms and Conditions.
              Depending on the Application, these may include:
            </p>
            <ul className="list-disc list-inside text-gray-600 ml-4 space-y-2">
              <li>
                <a href="https://policies.google.com/terms" target="_blank" rel="noopener noreferrer"
                   className="text-indigo-600 hover:text-indigo-800 transition-colors">
                  Google Terms of Service
                </a>
                {' '}— Google Sign-In and Google Play Services
              </li>
              <li>
                <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/" target="_blank" rel="noopener noreferrer"
                   className="text-indigo-600 hover:text-indigo-800 transition-colors">
                  Apple Standard EULA
                </a>
                {' '}— iOS App Store distribution
              </li>
              <li>
                <a href="https://supabase.com/terms" target="_blank" rel="noopener noreferrer"
                   className="text-indigo-600 hover:text-indigo-800 transition-colors">
                  Supabase Terms of Service
                </a>
                {' '}— cloud infrastructure, authentication, and storage
              </li>
              <li>
                <a href="https://www.revenuecat.com/terms" target="_blank" rel="noopener noreferrer"
                   className="text-indigo-600 hover:text-indigo-800 transition-colors">
                  RevenueCat Terms of Service
                </a>
                {' '}— subscription and in-app purchase management
              </li>
            </ul>
            <p className="text-gray-600">
              Not all services listed above are used by every Application. Only those relevant to a specific
              Application apply to your use of that Application.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-indigo-600">
              Service Usage and Limitations
            </h2>
            <p className="text-gray-600">
              Some Applications require an active internet connection to function fully. The Service Provider
              cannot be held responsible if an Application does not function at full capacity due to lack of
              internet access or exhausted data allowances. Users are responsible for any charges incurred
              from their mobile provider for data usage.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-indigo-600">
              Account Termination
            </h2>
            <p className="text-gray-600">
              The Service Provider reserves the right to suspend or terminate your account at any time if
              you violate these terms. You may also request account deletion by contacting the Service
              Provider at the email address below. Upon deletion, your data will be permanently removed
              from our servers in accordance with our Privacy Policy.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-indigo-600">
              Updates and Modifications
            </h2>
            <p className="text-gray-600">
              The Service Provider may update Applications at any time and may modify these terms and
              conditions. You agree to accept updates to Applications when offered. The Service Provider
              reserves the right to cease providing any Application and terminate its use at any time
              without notice.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-indigo-600">
              Disclaimer of Warranties
            </h2>
            <p className="text-gray-600">
              {`Applications are provided "AS IS" without warranties of any kind, express or implied.
              The Service Provider does not warrant that any Application will be uninterrupted, error-free,
              or free of harmful components.`}
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-indigo-600">
              Changes to Terms and Conditions
            </h2>
            <p className="text-gray-600">
              The Service Provider may periodically update these Terms and Conditions. You are advised to
              review this page regularly. Continued use of any Application after changes are posted
              constitutes your acceptance of the updated terms.
            </p>
            <p className="text-sm text-gray-500 italic">
              These terms and conditions are effective as of 2026-12-22
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-indigo-600">
              Contact Us
            </h2>
            <p className="text-gray-600">
              If you have any questions or suggestions about these Terms and Conditions, please contact the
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
