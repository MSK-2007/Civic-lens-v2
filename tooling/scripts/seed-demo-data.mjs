export const DEMO_SEED_TAG = 'civiclens_demo_v1';

export const DEMO_OFFICERS = [
  {
    key: 'OFFICER-01',
    fullName: 'Demo Officer 01',
    email: 'demo.officer01@demo.civiclens.local',
    departmentCode: 'ELEC',
  },
  {
    key: 'OFFICER-02',
    fullName: 'Demo Officer 02',
    email: 'demo.officer02@demo.civiclens.local',
    departmentCode: 'ELEC',
  },
  {
    key: 'OFFICER-03',
    fullName: 'Demo Officer 03',
    email: 'demo.officer03@demo.civiclens.local',
    departmentCode: 'ENV',
  },
  {
    key: 'OFFICER-04',
    fullName: 'Demo Officer 04',
    email: 'demo.officer04@demo.civiclens.local',
    departmentCode: 'ENV',
  },
  {
    key: 'OFFICER-05',
    fullName: 'Demo Officer 05',
    email: 'demo.officer05@demo.civiclens.local',
    departmentCode: 'ROADS',
  },
  {
    key: 'OFFICER-06',
    fullName: 'Demo Officer 06',
    email: 'demo.officer06@demo.civiclens.local',
    departmentCode: 'ROADS',
  },
  {
    key: 'OFFICER-07',
    fullName: 'Demo Officer 07',
    email: 'demo.officer07@demo.civiclens.local',
    departmentCode: 'TRAF',
  },
  {
    key: 'OFFICER-08',
    fullName: 'Demo Officer 08',
    email: 'demo.officer08@demo.civiclens.local',
    departmentCode: 'TRAF',
  },
  {
    key: 'OFFICER-09',
    fullName: 'Demo Officer 09',
    email: 'demo.officer09@demo.civiclens.local',
    departmentCode: 'WASTE',
  },
  {
    key: 'OFFICER-10',
    fullName: 'Demo Officer 10',
    email: 'demo.officer10@demo.civiclens.local',
    departmentCode: 'WATER',
  },
];

export const DEMO_COMPLAINTS = [
  {
    key: 'DEMO-01',
    referenceNumber: 'CL-2026-900001',
    departmentCode: 'ROADS',
    title: 'Deep pothole cluster near Indiranagar 100 Feet Road junction',
    description:
      'Multiple deep potholes spanning the left lane near the 12th Main signal are forcing two-wheelers to swerve abruptly into fast-moving traffic.',
    priority: 'High',
    status: 'In Progress',
    latitude: 12.9718,
    longitude: 77.6412,
    address: '100 Feet Road & 12th Main Junction, Indiranagar, Bengaluru',
    ward: 'Ward 80 - Hoysala Nagar',
    officerKey: 'OFFICER-05',
    hoursAgo: 30,
  },
  {
    key: 'DEMO-02',
    referenceNumber: 'CL-2026-900002',
    departmentCode: 'ROADS',
    title: 'Collapsed footpath slab outside Koramangala BDA Complex',
    description:
      'A 4-meter concrete slab over the roadside pedestrian walkway has caved in, exposing sharp rebar and forcing pedestrians onto the carriageway.',
    priority: 'Medium',
    status: 'Assigned',
    latitude: 12.9345,
    longitude: 77.6244,
    address: '3rd Block, Koramangala BDA Complex Road, Bengaluru',
    ward: 'Ward 151 - Koramangala',
    officerKey: 'OFFICER-06',
    hoursAgo: 18,
  },
  {
    key: 'DEMO-03',
    referenceNumber: 'CL-2026-900003',
    departmentCode: 'WATER',
    title: 'Burst main pipeline flooding HSR Layout 27th Main',
    description:
      'Clean drinking water has been gushing from a ruptured underground main since early morning, submerging the service road and reducing pressure nearby.',
    priority: 'Critical',
    status: 'In Progress',
    latitude: 12.9121,
    longitude: 77.6446,
    address: '27th Main Road, Sector 1, HSR Layout, Bengaluru',
    ward: 'Ward 174 - HSR Layout',
    officerKey: 'OFFICER-10',
    hoursAgo: 6,
  },
  {
    key: 'DEMO-04',
    referenceNumber: 'CL-2026-900004',
    departmentCode: 'WATER',
    title: 'Blocked storm drain causing stagnation near Jayanagar 4th Block',
    description:
      'Silt and plastic debris have completely clogged the corner storm-water grate, leading to stagnant water pooling across the bus bay.',
    priority: 'High',
    status: 'Reported',
    latitude: 12.9279,
    longitude: 77.5838,
    address: '11th Main Road, 4th Block, Jayanagar, Bengaluru',
    ward: 'Ward 168 - Pattabhiram Nagar',
    officerKey: null,
    hoursAgo: 4,
  },
  {
    key: 'DEMO-05',
    referenceNumber: 'CL-2026-900005',
    departmentCode: 'ELEC',
    title: 'Row of 14 streetlights out along Whitefield ITPL Main Road',
    description:
      'All LED streetlamps along the 400-meter stretch between Hope Farm and ITPL Gate 2 have been dark for three consecutive nights.',
    priority: 'High',
    status: 'Assigned',
    latitude: 12.9855,
    longitude: 77.7366,
    address: 'ITPL Main Road near Hope Farm Signal, Whitefield, Bengaluru',
    ward: 'Ward 84 - Hagadur',
    officerKey: 'OFFICER-01',
    hoursAgo: 12,
  },
  {
    key: 'DEMO-06',
    referenceNumber: 'CL-2026-900006',
    departmentCode: 'ELEC',
    title: 'Exposed transformer feeder box door on Malleshwaram 8th Cross',
    description:
      'The metal latch on the roadside feeder pillar is broken and live insulated cables are exposed at pedestrian eye level.',
    priority: 'Critical',
    status: 'Resolved',
    latitude: 13.0035,
    longitude: 77.5689,
    address: '8th Cross, Sampige Road, Malleshwaram, Bengaluru',
    ward: 'Ward 45 - Malleshwaram',
    officerKey: 'OFFICER-02',
    hoursAgo: 40,
  },
  {
    key: 'DEMO-07',
    referenceNumber: 'CL-2026-900007',
    departmentCode: 'TRAF',
    title: 'Malfunctioning pedestrian signal at Silk Board North approach',
    description:
      'The pedestrian crossing indicator stays stuck on red while the timer counts down, causing confusion during evening peak hours.',
    priority: 'Critical',
    status: 'In Progress',
    latitude: 12.9177,
    longitude: 77.6238,
    address: 'Outer Ring Road, Silk Board Junction, Bengaluru',
    ward: 'Ward 173 - Jakkasandra',
    officerKey: 'OFFICER-07',
    hoursAgo: 5,
  },
  {
    key: 'DEMO-08',
    referenceNumber: 'CL-2026-900008',
    departmentCode: 'TRAF',
    title: 'Faded zebra crossing and missing school zone sign near Hebbal',
    description:
      'Road markings outside the government school gate have worn off completely and the speed-limit warning board was knocked down.',
    priority: 'Low',
    status: 'Reported',
    latitude: 13.0358,
    longitude: 77.597,
    address: 'Bellary Road Service Lane, Hebbal, Bengaluru',
    ward: 'Ward 21 - Hebbal',
    officerKey: null,
    hoursAgo: 10,
  },
  {
    key: 'DEMO-09',
    referenceNumber: 'CL-2026-900009',
    departmentCode: 'WASTE',
    title: 'Overflowing community waste compactor behind MG Road Metro',
    description:
      'Uncollected commercial and household waste has spilled onto the lane behind the metro station, creating foul odor and attracting stray animals.',
    priority: 'Medium',
    status: 'Resolved',
    latitude: 12.9756,
    longitude: 77.6066,
    address: 'Church Street Cross Lane near MG Road Metro, Bengaluru',
    ward: 'Ward 111 - Shanthala Nagar',
    officerKey: 'OFFICER-09',
    hoursAgo: 36,
  },
  {
    key: 'DEMO-10',
    referenceNumber: 'CL-2026-900010',
    departmentCode: 'ENV',
    title: 'Fallen rain-tree branch blocking Yelahanka New Town Park path',
    description:
      'A heavy branch snapped during last night squall and is resting across the jogging track and park perimeter fence.',
    priority: 'Low',
    status: 'Assigned',
    latitude: 13.1007,
    longitude: 77.5963,
    address: 'Sector A Park, Yelahanka New Town, Bengaluru',
    ward: 'Ward 4 - Yelahanka Satellite Town',
    officerKey: 'OFFICER-03',
    hoursAgo: 20,
  },
];

export function buildStatusHistorySteps(status) {
  switch (status) {
    case 'Reported':
      return [{ fromStatus: null, toStatus: 'Reported', reason: 'Citizen submitted demo complaint.' }];
    case 'Assigned':
      return [
        { fromStatus: null, toStatus: 'Reported', reason: 'Citizen submitted demo complaint.' },
        { fromStatus: 'Reported', toStatus: 'Assigned', reason: 'Assigned to department officer.' },
      ];
    case 'In Progress':
      return [
        { fromStatus: null, toStatus: 'Reported', reason: 'Citizen submitted demo complaint.' },
        { fromStatus: 'Reported', toStatus: 'Assigned', reason: 'Assigned to department officer.' },
        { fromStatus: 'Assigned', toStatus: 'In Progress', reason: 'Field inspection and repair underway.' },
      ];
    case 'Resolved':
      return [
        { fromStatus: null, toStatus: 'Reported', reason: 'Citizen submitted demo complaint.' },
        { fromStatus: 'Reported', toStatus: 'Assigned', reason: 'Assigned to department officer.' },
        { fromStatus: 'Assigned', toStatus: 'In Progress', reason: 'Field repair team dispatched.' },
        { fromStatus: 'In Progress', toStatus: 'Resolved', reason: 'Issue resolved and verified on site.' },
      ];
    default:
      throw new Error(`Unsupported demo complaint status: ${status}`);
  }
}
