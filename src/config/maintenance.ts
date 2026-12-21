/**
 * What the client sees in the Overview's "Website maintenance" card.
 *
 * Update at every monthly check-in, along with updates/maintenance-schedule.md:
 * add the new month at the TOP of `months`, then refresh `comingUp` and
 * `updated`. The newest month shows in full; older ones fold away beneath it.
 *
 * Written for the client: plain words, what it does for them, "I" rather than
 * "we". Don't list internal work they'd have no use for, and don't promise
 * dates in `comingUp` that aren't settled.
 */
export interface MaintenanceItem {
  title: string;
  detail?: string;
}

export interface MaintenanceMonth {
  /** YYYY-MM */
  month: string;
  done: MaintenanceItem[];
}

export interface MaintenanceLog {
  /** YYYY-MM-DD */
  updated: string;
  months: MaintenanceMonth[];
  comingUp: MaintenanceItem[];
}

const maintenance: MaintenanceLog = {
  updated: '2026-12-21',
  months: [
    {
      month: '2026-12',
      done: [
        { title: 'Consign page video fixed', detail: 'A security update I made in July was stopping the video from playing. It plays again now.' },
        { title: 'Partners & Resources page connected', detail: 'Your new page now opens from the menu. The Studio will now remind you to fill in a page\'s web address (slug) before publishing.' },
        { title: 'Blog Assist tested', detail: 'I took a test post from idea to draft to live on the site, then removed it. It\'s ready for you to use.' },
        { title: 'Better previews when a post is shared', detail: 'Links to your blog posts now show that post\'s own title and photo on Facebook and in texts.' },
        { title: 'Post dates fill themselves in', detail: 'If you publish a blog post without a date, the current date is added for you.' },
        { title: 'Stronger security', detail: 'Added protections to the contact form and this dashboard, and installed security updates.' },
        { title: 'Hours and phone kept in step for search engines', detail: 'When you change them on the Edit Website page, the details your site gives search engines change too. Your Google Business Profile is separate.' },
        { title: 'New sharing image and browser icon', detail: 'Your logo appears when the site is shared, and your leaf appears in browser tabs.' },
      ],
    },
    {
      month: '2026-11',
      done: [
        { title: 'Edit Website page', detail: 'Change your hours, closures, header message, sale page, FAQs, phone and email from this dashboard.' },
        { title: 'Help & How-To page', detail: 'Written guides for the dashboard and for editing your site.' },
        { title: 'Sign-in fix', detail: 'Pages no longer show errors when you come back after being signed in for a while.' },
      ],
    },
    {
      month: '2026-10',
      done: [
        { title: 'Monthly Reports', detail: 'A report for each finished month, with a year of history.' },
        { title: 'New Overview page', detail: 'This month\'s visits, last month\'s report and your site\'s health in one place.' },
      ],
    },
  ],
  comingUp: [
    { title: 'A Blog Assist walkthrough with you', detail: 'A short screen share, followed by a video you can rewatch.' },
    { title: 'More writing help in Blog Assist', detail: 'Writing prompts, plus title and outline starters.' },
    { title: 'Your brand colors on the website', detail: 'Bringing in your blush and midnight.' },
    { title: 'Pages for nearby towns', detail: 'Parker, Castle Rock and Franktown, to help families there find you.' },
  ],
};

export default maintenance;
