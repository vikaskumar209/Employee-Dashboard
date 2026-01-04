
export interface Employee {
  id: string;
  fullName: string;
  gender: 'Male' | 'Female' | 'Other';
  dob: string;
  state: string;
  profileImage: string;
  isActive: boolean;
  createdAt: string;
  description?: string;
}

export const INDIA_STATES = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
  "Andaman and Nicobar Islands",
  "Chandigarh",
  "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi",
  "Jammu and Kashmir",
  "Ladakh",
  "Lakshadweep",
  "Puducherry"
];


export const MOCK_EMPLOYEES: Employee[] = [
  {
    id: 'EMP001',
    fullName: 'Jane Doe',
    gender: 'Female',
    dob: '1992-05-15',
    state: 'Andhra Pradesh',
    profileImage: 'https://picsum.photos/seed/jane/200',
    isActive: true,
    createdAt: new Date().toISOString(),
    description: "A dedicated employee with 5 years of experience in project management."
  },
  {
    id: 'EMP002',
    fullName: 'John Smith',
    gender: 'Male',
    dob: '1988-11-20',
    state: 'Assam',
    profileImage: 'https://picsum.photos/seed/john/200',
    isActive: true,
    createdAt: new Date().toISOString(),
    description: "An innovative software developer specializing in frontend technologies."
  },
  {
    id: 'EMP003',
    fullName: 'Alex Rivera',
    gender: 'Other',
    dob: '1995-02-10',
    state: 'Bihar',
    profileImage: 'https://picsum.photos/seed/alex/200',
    isActive: false,
    createdAt: new Date().toISOString(),
    description: "A creative graphic designer with a passion for visual storytelling."
  }
];

export const mockdata = MOCK_EMPLOYEES;
export const states = INDIA_STATES;
