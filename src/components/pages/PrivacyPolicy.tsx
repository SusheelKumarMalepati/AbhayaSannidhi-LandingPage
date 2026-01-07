export const PrivacyPolicy = () => (
  <section className="min-h-screen bg-black text-white py-24 px-6">
    <div className="max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold mb-6 font-playfair">Privacy Policy</h1>

      <p className="mb-4 text-gray-300">
        Abhaya Sannidhi SOS (“we,” “our,” or “the Platform”) respects your
        privacy and is committed to protecting your personal information.
      </p>

      <ul className="list-disc list-inside text-gray-400 space-y-2 mb-4">
        <li>
          <strong>Information We Collect:</strong> Personal info, location
          during SOS, device & usage info.
        </li>
        <li>
          <strong>How We Use Information:</strong> Emergency alerts,
          coordination, platform improvement.
        </li>
        <li>
          <strong>Data Sharing:</strong> Only with authorized responders or as
          required by law. We do not sell or rent data.
        </li>
        <li>
          <strong>Data Security:</strong> Industry-standard encryption & access
          control.
        </li>
        <li>
          <strong>User Rights:</strong> Access, correct, or request deletion of
          personal info.
        </li>
      </ul>

      <p className="text-gray-300">
        For any privacy-related concerns, contact us at{" "}
        <a
          className="text-saffron underline"
          href="mailto:collaboration@abhayasannidhi.org"
        >
          collaboration@abhayasannidhi.org
        </a>
        .
      </p>
    </div>
  </section>
);
