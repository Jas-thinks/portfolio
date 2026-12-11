// Figures below were read from the public profile APIs/pages on 11 Dec 2026:
//  - Codeforces: official API (user.info, user.rating, user.status)
//  - LeetCode: public GraphQL (matchedUser, userContestRanking)
//  - CodeChef: public profile page (solved count confirmed 11 Dec; rating is a 20 Nov snapshot)
export const codeforcesHistory = [
  358, 610, 738, 780, 865, 895, 803, 753, 742, 868, 773, 838, 777, 834, 864, 911, 912, 921, 1009, 982, 1065, 1068,
  1189, 1140, 1095, 1242, 1332, 1406, 1365, 1440, 1382, 1382, 1338, 1279, 1234, 1247, 1300, 1296, 1357, 1434, 1352,
  1400, 1406, 1448, 1307, 1176, 1065,
]

export const totals = {
  combined: 754,
  breakdown: 'Codeforces 488 · CodeChef 145 · LeetCode 121',
  note: 'Distinct problems per platform. Cross-platform duplicates are not subtracted.',
}

export const platforms = [
  {
    id: 'codeforces',
    name: 'Codeforces',
    handle: 'jas.thinks',
    url: 'https://codeforces.com/profile/jas.thinks',
    asOf: '11 Dec 2026',
    stats: [
      { k: 'Solved', v: '488', note: 'distinct problems' },
      { k: 'Peak rating', v: '1448', note: 'Specialist' },
      { k: 'Current', v: '1065', note: 'Newbie · after a dip' },
      { k: 'Rated contests', v: '47', note: '' },
    ],
  },
  {
    id: 'codechef',
    name: 'CodeChef',
    handle: 'jasthinks',
    url: 'https://www.codechef.com/users/jasthinks',
    asOf: 'solved 11 Dec · rating 20 Nov 2026',
    stats: [
      { k: 'Problems solved', v: '145', note: '' },
      { k: 'Rating', v: '1476', note: '2★ · Div 3' },
      { k: 'Highest', v: '1497', note: '' },
    ],
  },
  {
    id: 'leetcode',
    name: 'LeetCode',
    handle: 'Jas_thinks',
    url: 'https://leetcode.com/u/Jas_thinks/',
    asOf: '11 Dec 2026',
    stats: [
      { k: 'Solved', v: '121', note: '62 E · 52 M · 7 H' },
      { k: 'Contest rating', v: '1446', note: '3 contests' },
      { k: 'Active days', v: '35', note: '10-day streak' },
    ],
  },
] as const
