export const TermsOfService = () => (
  <section className="min-h-screen bg-black text-white py-24 px-6">
    <div className="max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold mb-6 font-playfair">
        Terms of Service
      </h1>

      <ul className="list-disc list-inside text-gray-400 space-y-2 mb-4">
        <li>
          <strong>Use of Platform:</strong> Provides public safety services.
          Users must provide accurate info when activating SOS.
        </li>
        <li>
          <strong>User Responsibilities:</strong> Do not misuse or disrupt
          services. Enable necessary device permissions.
        </li>
        <li>
          <strong>Limitation of Liability:</strong> Platform is supportive; not
          responsible for delays caused by network or third-party services.
        </li>
        <li>
          <strong>Intellectual Property:</strong> All content, logos, and
          software belong to Abhaya Sannidhi SOS. Do not reuse without
          permission.
        </li>
        <li>
          <strong>Modification & Termination:</strong> We may update services,
          features, or policies anytime. Users will be notified of major
          changes.
        </li>
        <li>
          <strong>Governing Law:</strong> Laws of India.
        </li>
      </ul>

      <p className="text-gray-300">
        Contact:{" "}
        <a
          className="text-saffron underline"
          href="mailto:collaboration@abhayasannidhi.org"
        >
          collaboration@abhayasannidhi.org
        </a>
      </p>
    </div>
  </section>
);
