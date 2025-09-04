export const grievances = [
  {
    id: 'HYD-ELEC-250903-101',
    date: '2025-09-03',
    location: 'KBR Park',
    status: 'New',
    department: 'electricity',
    complaint: 'KBR Park దగ్గర ఉన్న వీధి దీపం పని చేయడం లేదు.',
    citizenName: 'Rajesh Kumar',
    citizenPhone: '+91 9876543210',
    priority: 'Medium',
    messages: [
      { 
        sender: 'citizen', 
        text: 'Street light near KBR Park is not working since 2 days', 
        time: '2025-09-03 10:30' 
      }
    ]
  },
  {
    id: 'HYD-ELEC-250903-102',
    date: '2025-09-03',
    location: 'Banjara Hills',
    status: 'In-Progress',
    department: 'electricity',
    complaint: 'Power outage in Banjara Hills area since morning',
    citizenName: 'Priya Sharma',
    citizenPhone: '+91 9876543211',
    priority: 'High',
    messages: [
      { 
        sender: 'citizen', 
        text: 'Power has been out since 6 AM', 
        time: '2025-09-03 08:00' 
      },
      { 
        sender: 'official', 
        text: 'Our team is working on it. Will be resolved by 2 PM.', 
        time: '2025-09-03 11:00' 
      }
    ]
  },
  {
    id: 'HYD-WATER-250903-201',
    date: '2025-09-03',
    location: 'Jubilee Hills',
    status: 'New',
    department: 'water',
    complaint: 'Water supply irregular in Jubilee Hills since last week',
    citizenName: 'Mohammed Ali',
    citizenPhone: '+91 9876543212',
    priority: 'High',
    messages: [
      { 
        sender: 'citizen', 
        text: 'Water comes only for 2 hours daily', 
        time: '2025-09-03 09:15' 
      }
    ]
  },
  {
    id: 'HYD-ELEC-250902-103',
    date: '2025-09-02',
    location: 'Secunderabad',
    status: 'Resolved',
    department: 'electricity',
    complaint: 'Transformer issue in Secunderabad residential area',
    citizenName: 'Lakshmi Devi',
    citizenPhone: '+91 9876543213',
    priority: 'High',
    messages: [
      { 
        sender: 'citizen', 
        text: 'Transformer making strange noises', 
        time: '2025-09-02 16:20' 
      },
      { 
        sender: 'official', 
        text: 'Team dispatched. Will check within 2 hours.', 
        time: '2025-09-02 16:45' 
      },
      { 
        sender: 'official', 
        text: 'Issue resolved. Transformer serviced.', 
        time: '2025-09-02 19:30' 
      }
    ]
  },
  {
    id: 'HYD-WATER-250902-202',
    date: '2025-09-02',
    location: 'Gachibowli',
    status: 'In-Progress',
    department: 'water',
    complaint: 'Water pipeline burst near tech park',
    citizenName: 'Suresh Reddy',
    citizenPhone: '+91 9876543214',
    priority: 'High',
    messages: [
      { 
        sender: 'citizen', 
        text: 'Major water leak causing road flooding', 
        time: '2025-09-02 14:30' 
      },
      { 
        sender: 'official', 
        text: 'Emergency team dispatched. Work in progress.', 
        time: '2025-09-02 15:00' 
      }
    ]
  }
];