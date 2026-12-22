import type { ReactNode } from "react";

// TODO: Fill these in before publishing. They must match the Google Play listing.
const APP_NAME = "Sett - Gym Log Workout Tracker";
const DEVELOPER_NAME = "Devlizer";
const CONTACT_EMAIL = "contact@devlizer.com";

const LAST_UPDATED = { label: "December 22, 2026", iso: "2026-12-22" };

const STYLES = `
:root {
  --policy-bg: #ffffff;
  --policy-text: #2b2b2b;
  --policy-heading: #111111;
  --policy-muted: #5c5c5c;
  --policy-link: #5636d6;
  color-scheme: light dark;
}
@media (prefers-color-scheme: dark) {
  :root {
    --policy-bg: #232323;
    --policy-text: #d6d6d6;
    --policy-heading: #ffffff;
    --policy-muted: #b0b0b5;
    --policy-link: #e2f163;
  }
}
body {
  margin: 0;
  background: var(--policy-bg);
}
.policy {
  max-width: 60ch;
  margin-inline: auto;
  padding: 3rem 1.25rem;
  color: var(--policy-text);
  font-family: system-ui, sans-serif;
  font-size: 1.0625rem;
  line-height: 1.6;
  overflow-wrap: break-word;
}
.policy h1,
.policy h2 {
  color: var(--policy-heading);
  line-height: 1.25;
  text-wrap: balance;
}
.policy h1 {
  margin: 0 0 0.5rem;
  font-size: clamp(1.75rem, 1.25rem + 2vw, 2.5rem);
}
.policy h2 {
  margin: 2.5rem 0 0.75rem;
  font-size: 1.25rem;
}
.policy p {
  margin: 0 0 1rem;
  text-wrap: pretty;
}
.policy a {
  color: var(--policy-link);
}
.policy .policy-date {
  margin-bottom: 2rem;
  color: var(--policy-muted);
}
`;

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

export default function PrivacyPolicy() {
  return (
    <>
      <title>{`Privacy Policy - ${APP_NAME}`}</title>
      <meta name="color-scheme" content="light dark" />
      <style>{STYLES}</style>

      <main className="policy" lang="en">
        <h1>{APP_NAME} Privacy Policy</h1>
        <p className="policy-date">
          Last updated: <time dateTime={LAST_UPDATED.iso}>{LAST_UPDATED.label}</time>
        </p>

        <p>
          This policy explains how the {APP_NAME} Android app, developed by {DEVELOPER_NAME}, handles your information. Your workout data is stored on
          your device, and we do not collect it.
        </p>

        <Section title="Data stored on your device">
          <p>
            The app saves your routines, workouts (exercises, sets, reps, weights and times) and settings, such as your training goal, experience
            level and equipment. It also saves exercise details you have viewed so they open offline.
          </p>
          <p>This data is kept in the app&apos;s private storage on your device. We do not receive it and cannot see it.</p>
          <p>The app has no accounts, ads, analytics or tracking.</p>
        </Section>

        <Section title="Exercise library">
          <p>
            Exercise information and images come from <a href="https://wger.de">wger.de</a>, a third-party service. When you browse or search
            exercises, or view their images, the app connects to wger over an encrypted connection.
          </p>
          <p>
            wger receives your search text, the filters you choose, the exercises you open and standard connection details such as your IP address.
            The app does not send your routines, workout history or settings to wger.
          </p>
          <p>
            wger handles this information under the <a href="https://wger.de/en/software/privacy-policy">wger privacy policy</a>.
          </p>
        </Section>

        <Section title="Device backups">
          <p>
            If backup is turned on in your Android settings, Android may include the app&apos;s data in your Google account backup or copy it when you
            move to a new device. Google handles those backups under the <a href="https://policies.google.com/privacy">Google privacy policy</a>, and
            you can turn them off in your device settings.
          </p>
        </Section>

        <Section title="External links">
          <p>Some links in the app, including exercise videos, open outside it. The sites you visit have their own privacy policies.</p>
        </Section>

        <Section title="Purchases">
          <p>Google Play processes the purchase of the app. The app does not handle or store your payment details.</p>
        </Section>

        <Section title="Keeping and deleting your data">
          <p>Your data stays on your device until you delete it. You can delete routines and workouts in the app.</p>
          <p>
            To delete everything on the device, clear the app&apos;s storage in Android settings or uninstall the app. Copies in a Google backup are
            managed from your Google account.
          </p>
        </Section>

        <Section title="Children">
          <p>The app is not directed at children under 13, and we do not knowingly collect personal information from them.</p>
        </Section>

        <Section title="Changes to this policy">
          <p>If this policy changes, we will update this page and the date at the top.</p>
        </Section>

        <Section title="Contact">
          <p>
            For privacy questions, contact {DEVELOPER_NAME} at <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
          </p>
        </Section>
      </main>
    </>
  );
}
