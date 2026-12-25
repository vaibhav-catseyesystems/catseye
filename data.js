// The product and industry lists. Every page is built from these, so add, remove or reorder here.
// Facts come from catseyetech.in, 7rights.com and eqomos.com. `mock` names a preview in mocks.js.
// `draft: true` marks copy that Catseye still has to confirm, and shows a note on the product page.
const PRODUCTS = [
  {
    id: 'caslite', name: 'Caslite', industry: 'healthcare', mock: 'caslite',
    color: '#f3cdb9', deep: '#5b2413',
    line: 'Hair and scalp diagnosis, measured under the microscope.',
    problem: 'Hair and scalp problems are hard to judge by eye. Caslite gives trichologists measurements to work from.',
    does: [
      ['Growth, thickness and density', 'Calculated from microscope images of the hair and scalp.'],
      ['Nutritional deficiency', 'Helps detect hair problems linked to nutrition.'],
      ['Scalp conditions', 'Helps detect scalp-based diseases.'],
      ['Styling damage', 'Helps detect the overuse of styling products.'],
    ],
    value: 'Doctor and patient can look at the same numbers and talk about the same thing.',
    flow: ['Microscope image', 'Measures each hair', 'Growth, thickness, density'], kind: 'Image analysis',
  },
  {
    id: '7rights', name: '7Rights', industry: 'logistics', mock: 'rights', site: 'https://www.7rights.com/',
    color: '#d9cbf5', deep: '#3f1c78',
    line: 'Couriers, warehouses and fleets on one screen.',
    problem: 'A parcel passes through many hands: pickup staff, hubs, partners, drivers. 7Rights keeps them all on one record.',
    does: [
      ['Pickup and delivery', 'Requests, delivery sheets and proof of delivery, with a field app that also works offline.'],
      ['Live tracking', 'Follow vehicles, people and parcels as they move.'],
      ['Turnaround alerts', 'Shipments that run past their promised time are flagged.'],
      ['Partners and franchises', 'Manage 3PLs, vendors, co-loaders and franchise billing.'],
      ['Finance', 'Bills, remittances, expenses and approvals.'],
      ['Connections', 'APIs for orders, tracking, serviceability and freight.'],
    ],
    value: 'Operations teams see what is late, where it is and who has it, without calling around.',
    flow: ['Pickup scan', 'Checks turnaround time', 'Late parcels flagged'], kind: 'Automation',
  },
  {
    id: 'rms', name: 'RMS 2.0', industry: 'enterprise', mock: 'rms', draft: true,
    color: '#c9dfc2', deep: '#1f4423',
    line: 'Record management, from first entry to final disposal.',
    problem: 'A record matters for years after it is created. RMS 2.0 is our system for keeping track of each one through its whole life.',
    does: [
      ['Register', 'Keep one list of the records the business holds.'],
      ['Follow', 'See which stage each record has reached.'],
      ['Retain', 'Know how long each record needs to be kept.'],
      ['Close', 'Handle records that have reached the end of their life.'],
    ],
    value: 'A business knows what it holds, and what should happen to it next.',
    flow: ['New record', 'Follows it through each stage', 'Kept or closed on time'], kind: 'Workflow',
  },
  {
    id: 'titanium', name: 'Titanium Analytics', short: 'Titanium', industry: 'enterprise', mock: 'titanium',
    color: '#ccd8de', deep: '#1d3440',
    line: 'Every business record, found in moments.',
    problem: 'Records pile up in folders nobody can search. Titanium brings the whole document store within reach, from filing to disposal.',
    does: [
      ['Organise', 'Bring files and records into one managed store.'],
      ['Search and retrieve', 'Reach any file or detail quickly.'],
      ['Manage', 'Keep large volumes of online documents in order.'],
      ['Dispose', 'Remove documents that are no longer needed.'],
    ],
    value: 'People spend their time using information, not looking for it.',
    flow: ['Business document', 'Organises the record', 'Found, kept or disposed'], kind: 'Search',
  },
  {
    id: 'howl', name: 'HOWL', industry: 'enterprise', mock: 'howl',
    color: '#f6df86', deep: '#4b3a00',
    line: 'Know where the working day went.',
    problem: 'Time, tasks and requests usually live in separate tools. HOWL keeps them together in one web app.',
    does: [
      ['Timesheets', 'Capture hours across the week.'],
      ['Built-in timer', 'Record the time spent on each task.'],
      ['Project collaboration', 'Work on shared projects in one place.'],
      ['Requests and helpdesk', 'Manage internal requests and support.'],
    ],
    value: 'Managers can see how time is spent, and teams stop filling in the same details twice.',
    flow: ['Task started', 'Records time spent', 'Hours on the timesheet'], kind: 'Automation',
  },
  {
    id: 'eqomos', name: 'eqomOS', industry: 'marketing', mock: 'eqomos', site: 'https://eqomos.com/',
    color: '#b5e4ea', deep: '#06424c',
    line: 'Run the store and know every customer.',
    problem: 'Orders, messages and returns sit in different systems, so nobody sees the whole customer. eqomOS holds them on one profile.',
    does: [
      ['Customer engagement', 'Segments built from real behaviour, with messages triggered by events such as an abandoned cart.'],
      ['Loyalty', 'Points, gift coupons and tiered benefits.'],
      ['AI catalogue engine', 'Turns a product photo into a draft listing. A person approves it before it goes live.'],
      ['Search by meaning', 'Shoppers can describe what they want, or search with an image.'],
      ['Analytics', 'Cohorts, funnels, channel performance and profit by product.'],
      ['Commerce', 'Storefront, orders, warehouse and suppliers in nine modules.'],
    ],
    value: 'Marketing, sales and service work from the same customer record.',
    flow: ['Product photo', 'Writes the listing, makes the images', 'Draft ready for approval'], kind: 'AI',
  },
  {
    id: 'examiner', name: 'Examiner', industry: 'education', mock: 'examiner', draft: true,
    color: '#f7bfc6', deep: '#6d1230',
    line: 'Learning management, from first lesson to final test.',
    problem: 'Teaching, testing and tracking often happen in different places. Examiner is our learning management system for bringing them together.',
    does: [
      ['Courses', 'Organise learning into clear steps.'],
      ['Tests', 'Check what learners have understood.'],
      ['Progress', 'See how far each learner has come.'],
    ],
    value: 'Teachers and trainers can see who is ready and who needs help.',
    flow: ['Lesson finished', 'Checks understanding', 'Progress updated'], kind: 'Learning',
  },
];

const INDUSTRIES = [
  { id: 'healthcare', name: 'Healthcare', color: '#f3cdb9', art: 'strands', text: 'Clinics need evidence they can show a patient. We turn microscope images into clear measurements.' },
  { id: 'logistics', name: 'Logistics', color: '#d9cbf5', art: 'routes', text: 'Every delivery depends on many teams. We keep them on one live record, from pickup to proof of delivery.' },
  { id: 'enterprise', name: 'Enterprise', color: '#ccd8de', art: 'sheets', text: 'Records, documents, requests and hours are what a business runs on. We make them easy to find and act on.' },
  { id: 'marketing', name: 'Marketing', color: '#b5e4ea', art: 'ripples', text: 'Good engagement starts with knowing the customer. We track what people do and help teams respond at the right time.' },
  { id: 'education', name: 'Education', color: '#f7bfc6', art: 'steps', text: 'Learning works when people can see their progress. We bring lessons, tests and results together.' },
];
