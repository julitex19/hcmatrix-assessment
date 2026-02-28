export type Employee = {
  id: string;
  name: string;
  email: string;
  jobTitle: string;
  department: string;
  location: string;
  type: string;
  startDate: string;
  status: "Active" | "On Leave" | "Onboarding";

  phone: string;
  dob: string;
  address: string;
  emergencyContact: {
    name: string;
    relationship: string;
    phone: string;
  };
};

export const employees: Employee[] = [
  {
    id: "1",
    name: "Sarah Johnson",
    email: "sarah.johnson@company.com",
    jobTitle: "Senior Software Engineer",
    department: "Engineering",
    location: "New York, NY",
    type: "Full-time",
    startDate: "Mar 15, 2021",
    status: "Active",

    phone: "(555) 123-4567",
    dob: "May 20, 1990",
    address: "123 Broadway, Apt 4B, New York, NY 10001",
    emergencyContact: {
      name: "Michael Johnson",
      relationship: "Spouse",
      phone: "(555) 987-6543",
    },
  },
  {
  id: "2",
  name: "David Miller",
  email: "david.miller@company.com",
  jobTitle: "Product Manager",
  department: "Product",
  location: "San Francisco, CA",
  type: "Full-time",
  startDate: "Jan 10, 2020",
  status: "On Leave",

  phone: "(555) 234-5678",
  dob: "August 12, 1988",
  address: "456 Market Street, San Francisco, CA 94105",
  emergencyContact: {
    name: "Laura Miller",
    relationship: "Wife",
    phone: "(555) 876-5432",
  },
},
{
  id: "3",
  name: "Emily Davis",
  email: "emily.davis@company.com",
  jobTitle: "UI/UX Designer",
  department: "Design",
  location: "Austin, TX",
  type: "Full-time",
  startDate: "Jul 22, 2022",
  status: "Active",

  phone: "(555) 345-6789",
  dob: "February 3, 1993",
  address: "789 South Congress Ave, Austin, TX 78704",
  emergencyContact: {
    name: "Robert Davis",
    relationship: "Father",
    phone: "(555) 765-4321",
  },
},
{
  id: "5",
  name: "Olivia Martinez",
  email: "olivia.martinez@company.com",
  jobTitle: "Marketing Manager",
  department: "Marketing",
  location: "Los Angeles, CA",
  type: "Full-time",
  startDate: "Apr 18, 2021",
  status: "Onboarding",

  phone: "(555) 567-8901",
  dob: "December 30, 1991",
  address: "654 Sunset Blvd, Los Angeles, CA 90028",
  emergencyContact: {
    name: "Carlos Martinez",
    relationship: "Brother",
    phone: "(555) 543-2109",
  },
},
{
  id: "6",
  name: "Daniel Thompson",
  email: "daniel.thompson@company.com",
  jobTitle: "Data Analyst",
  department: "Engineering",
  location: "Seattle, WA",
  type: "Contract",
  startDate: "Feb 1, 2023",
  status: "Active",

  phone: "(555) 678-9012",
  dob: "June 9, 1995",
  address: "987 Pine Street, Seattle, WA 98101",
  emergencyContact: {
    name: "Grace Thompson",
    relationship: "Mother",
    phone: "(555) 432-1098",
  },
},
{
  id: "7",
  name: "Sophia Brown",
  email: "sophia.brown@company.com",
  jobTitle: "Finance Analyst",
  department: "Finance",
  location: "Boston, MA",
  type: "Full-time",
  startDate: "Sep 12, 2020",
  status: "Active",

  phone: "(555) 789-0123",
  dob: "March 17, 1992",
  address: "147 Beacon Street, Boston, MA 02116",
  emergencyContact: {
    name: "Henry Brown",
    relationship: "Husband",
    phone: "(555) 321-0987",
  },
},

];