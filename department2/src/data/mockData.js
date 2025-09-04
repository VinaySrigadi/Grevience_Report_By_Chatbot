export const mockUsers = [
  {
    id: 1,
    username: 'electricity_dept_user',
    password: 'elec123',
    department: 'Electricity',
    name: 'Rajesh Kumar',
    role: 'Department Official'
  },
  {
    id: 2,
    username: 'water_dept_user',
    password: 'water123',
    department: 'Water Supply',
    name: 'Priya Sharma',
    role: 'Department Official'
  }
];

export const mockGrievances = [
  {
    id: 'HYD-ELEC-250903-101',
    department: 'Electricity',
    citizenComplaint: 'KBR Park దగ్గర ఉన్న వీధి దీపం పని చేయడం లేదు.',
    location: 'KBR Park, Hyderabad',
    status: 'New',
    date: '2024-09-03',
    citizenName: 'Ramesh Reddy',
    citizenPhone: '+91 9876543210',
    chatMessages: [
      {
        id: 1,
        message: 'Street light near KBR Park is not working for the past 3 days.',
        sender: 'citizen',
        timestamp: '2024-09-03T10:30:00Z'
      }
    ]
  },
  {
    id: 'HYD-ELEC-250903-102',
    department: 'Electricity',
    citizenComplaint: 'Power outage in Jubilee Hills area for more than 6 hours daily.',
    location: 'Jubilee Hills, Hyderabad',
    status: 'In-Progress',
    date: '2024-09-02',
    citizenName: 'Lakshmi Devi',
    citizenPhone: '+91 9876543211',
    chatMessages: [
      {
        id: 1,
        message: 'We are facing frequent power cuts in our area. Please help.',
        sender: 'citizen',
        timestamp: '2024-09-02T14:20:00Z'
      },
      {
        id: 2,
        message: 'We have identified the issue and our team is working on it. Expected resolution by tomorrow evening.',
        sender: 'official',
        timestamp: '2024-09-02T16:45:00Z'
      }
    ]
  },
  {
    id: 'HYD-ELEC-250901-103',
    department: 'Electricity',
    citizenComplaint: 'Transformer making loud noise in Banjara Hills.',
    location: 'Banjara Hills, Hyderabad',
    status: 'Resolved',
    date: '2024-09-01',
    citizenName: 'Suresh Babu',
    citizenPhone: '+91 9876543212',
    chatMessages: [
      {
        id: 1,
        message: 'The transformer near our building is making very loud noise.',
        sender: 'citizen',
        timestamp: '2024-09-01T09:15:00Z'
      },
      {
        id: 2,
        message: 'Our technical team will inspect the transformer today.',
        sender: 'official',
        timestamp: '2024-09-01T11:30:00Z'
      },
      {
        id: 3,
        message: 'The transformer has been repaired and the noise issue is resolved.',
        sender: 'official',
        timestamp: '2024-09-01T18:00:00Z'
      }
    ]
  },
  {
    id: 'HYD-WATER-250903-201',
    department: 'Water Supply',
    citizenComplaint: 'No water supply in Kondapur area for 2 days.',
    location: 'Kondapur, Hyderabad',
    status: 'New',
    date: '2024-09-03',
    citizenName: 'Anitha Rao',
    citizenPhone: '+91 9876543213',
    chatMessages: [
      {
        id: 1,
        message: 'We have no water supply in our area for the past 2 days. Please help urgently.',
        sender: 'citizen',
        timestamp: '2024-09-03T08:45:00Z'
      }
    ]
  },
  {
    id: 'HYD-WATER-250902-202',
    department: 'Water Supply',
    citizenComplaint: 'Water pipeline burst in Gachibowli main road.',
    location: 'Gachibowli, Hyderabad',
    status: 'In-Progress',
    date: '2024-09-02',
    citizenName: 'Venkat Reddy',
    citizenPhone: '+91 9876543214',
    chatMessages: [
      {
        id: 1,
        message: 'Water pipeline has burst on the main road causing flooding.',
        sender: 'citizen',
        timestamp: '2024-09-02T12:20:00Z'
      },
      {
        id: 2,
        message: 'Emergency repair team has been dispatched. Work in progress.',
        sender: 'official',
        timestamp: '2024-09-02T13:15:00Z'
      }
    ]
  }
];
