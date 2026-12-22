import React from "react";

const styles: Record<string, React.CSSProperties> = {
  page: {
    boxSizing: "border-box",
    maxWidth: 720,
    margin: "0 auto",
    padding: "48px 20px 64px",
    backgroundColor: "#ffffff",
    color: "#26332f",
    fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
    fontSize: 17,
    lineHeight: 1.65,
    overflowWrap: "break-word",
  },
  h1: { margin: "0 0 8px", color: "#10201b", fontSize: 34, fontWeight: 700, lineHeight: 1.2 },
  date: { margin: "0 0 28px", color: "#5a6964", fontSize: 15 },
  h2: { margin: "40px 0 10px", color: "#10201b", fontSize: 22, fontWeight: 650, lineHeight: 1.3 },
  p: { margin: "0 0 16px" },
  ul: { margin: "0 0 16px", paddingLeft: 24, listStyleType: "disc" },
  li: { margin: "0 0 8px" },
  a: { color: "#08705b", textDecoration: "underline", textUnderlineOffset: 3 },
};

export default function Privacy() {
  return (
    <div className="container" style={styles.page}>
      <h1 style={styles.h1}>Privacy Policy</h1>
      <p style={styles.date}>Effective date: December 22, 2026</p>
      <p style={styles.p}>
        Indexed is a free to-do list and planner app made by Devlizer. This policy explains what information the app uses, where it is kept, and what
        Google receives when the app shows ads. In this policy, "I" and "me" mean Devlizer.
      </p>

      <h2 style={styles.h2}>Your tasks and settings</h2>
      <p style={styles.p}>
        The app has no accounts, and I do not run a server that receives your data. Your tasks, notes, dates, lists and settings are saved in a
        database on your device. I cannot see them, and the app does not send them to me or to advertisers.
      </p>
      <p style={styles.p}>
        If backup is turned on in your Android settings, Android may include the app's data in your device backup or copy it when you move to a new
        phone. Google handles those backups under your Google account settings.
      </p>

      <h2 style={styles.h2}>Ads</h2>
      <p style={styles.p}>
        Indexed shows ads from Google AdMob, which needs an internet connection. The app asks Google for non-personalized ads only. To deliver ads,
        measure them and prevent fraud, Google may still collect and share:
      </p>
      <ul style={styles.ul}>
        <li style={styles.li}>your IP address, which can be used to estimate your general location</li>
        <li style={styles.li}>device identifiers, such as the Android advertising ID</li>
        <li style={styles.li}>how you interact with the app and its ads, such as app launches, taps and ad views</li>
        <li style={styles.li}>diagnostic information, such as app launch time and performance</li>
      </ul>
      <p style={styles.p}>
        You can reset or delete your advertising ID in your Android settings. Read more in{" "}
        <a style={styles.a} href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
          Google's Privacy Policy
        </a>{" "}
        and{" "}
        <a style={styles.a} href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">
          how Google uses information from apps that use its services
        </a>
        .
      </p>

      <h2 style={styles.h2}>Voice, clipboard and spoken reminders</h2>
      <p style={styles.p}>
        When you tap the microphone, your phone's speech recognition service listens and gives the app the text. The app does not receive or save the
        audio. Depending on your phone, that service may process your speech online under its own privacy policy.
      </p>
      <p style={styles.p}>The app reads your clipboard only when you tap the clipboard button, and uses the text to create tasks.</p>
      <p style={styles.p}>
        If you choose voice reminders, the app passes the task's text to your phone's text-to-speech service so it can be read aloud. That service has
        its own privacy policy too.
      </p>

      <h2 style={styles.h2}>Google Play</h2>
      <p style={styles.p}>
        The app uses Google Play to check for updates and may use it to ask for a rating. Google handles this under its own Privacy Policy. Reviews
        you post on Google Play are public.
      </p>

      <h2 style={styles.h2}>Permissions</h2>
      <ul style={styles.ul}>
        <li style={styles.li}>Notifications: to show reminders, the daily summary and the task count</li>
        <li style={styles.li}>Alarms and running at startup: to deliver reminders on time, including after your phone restarts</li>
        <li style={styles.li}>Vibration: for reminders that vibrate</li>
        <li style={styles.li}>Internet, network state and advertising ID: for ads and update checks</li>
      </ul>
      <p style={styles.p}>You can turn off notifications and alarms in your Android settings, but reminders may then be late or not appear.</p>

      <h2 style={styles.h2}>Keeping and deleting your data</h2>
      <p style={styles.p}>
        Your tasks stay on your device until you delete them. Deleted tasks go to Trash and stay there until you erase them. To remove everything,
        clear the app's storage in your Android settings or uninstall the app. A copy may remain in your device backup until you delete it or it
        expires.
      </p>
      <p style={styles.p}>
        I have no copy of your tasks, so I cannot recover or delete them for you. For data held by Google, use the controls in your Google account.
      </p>

      <h2 style={styles.h2}>Security</h2>
      <p style={styles.p}>
        Android keeps the app's database separate from other apps. The app does not add its own password or encryption, so anyone who can unlock your
        phone can open it. Use a screen lock, and avoid saving passwords or other sensitive details in tasks.
      </p>

      <h2 style={styles.h2}>Children</h2>
      <p style={styles.p}>
        Indexed is not directed at children under 13, and I do not knowingly collect personal information from them. If you believe a child has sent
        me personal information, contact me and I will delete it.
      </p>

      <h2 style={styles.h2}>Changes to this policy</h2>
      <p style={styles.p}>If this policy changes, I will post the new version on this page and update the date at the top.</p>

      <h2 style={styles.h2}>Contact</h2>
      <p style={styles.p}>
        If you have questions about this policy, email{" "}
        <a style={styles.a} href="mailto:contact@devlizer.com">
          contact@devlizer.com
        </a>
        . If you write to me, I will receive your email address and whatever you include in the message, and I will use them only to reply.
      </p>
    </div>
  );
}
