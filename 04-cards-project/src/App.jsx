
import Card from './components/card'

const App = () => {
   const arr=[10,20,30]
 
  
    
const jobOpenings = [
  {
    brandLogo: "https://imgs.search.brave.com/sLz3csZQztj77t6MNtZ_afOZHItchRamZyqP-CsgrWI/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/ZmluZXByaW50YXJ0/LmNvbS9pbWFnZXMv/YmxvZy9hbWF6b24t/bG9nby9hbWF6b25f/bG9nb19oaXN0b3J5/XzUuanBn",
    companyName: "Amazon",
    jobTitle: "Senior Manager, Projects",
    datePosted: "1 day ago",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$35 - $55/hour",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/sLz3csZQztj77t6MNtZ_afOZHItchRamZyqP-CsgrWI/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/ZmluZXByaW50YXJ0/LmNvbS9pbWFnZXMv/YmxvZy9hbWF6b24t/bG9nby9hbWF6b25f/bG9nb19oaXN0b3J5/XzUuanBn",
    companyName: "Amazon",
    jobTitle: "HR Associate Partner",
    datePosted: "4 days ago",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$12 - $20/hour",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/sLz3csZQztj77t6MNtZ_afOZHItchRamZyqP-CsgrWI/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/ZmluZXByaW50YXJ0/LmNvbS9pbWFnZXMv/YmxvZy9hbWF6b24t/bG9nby9hbWF6b25f/bG9nb19oaXN0b3J5/XzUuanBn",
    companyName: "Amazon",
    jobTitle: "NW Deployment Build Lead",
    datePosted: "4 days ago",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$18 - $30/hour",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/sLz3csZQztj77t6MNtZ_afOZHItchRamZyqP-CsgrWI/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/ZmluZXByaW50YXJ0/LmNvbS9pbWFnZXMv/YmxvZy9hbWF6b24t/bG9nby9hbWF6b25f/bG9nb19oaXN0b3J5/XzUuanBn",
    companyName: "Amazon",
    jobTitle: "Project Manager - Data Center Capacity",
    datePosted: "8 days ago",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$30 - $45/hour",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/sLz3csZQztj77t6MNtZ_afOZHItchRamZyqP-CsgrWI/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/ZmluZXByaW50YXJ0/LmNvbS9pbWFnZXMv/YmxvZy9hbWF6b24t/bG9nby9hbWF6b25f/bG9nb19oaXN0b3J5/XzUuanBn",
    companyName: "Amazon",
    jobTitle: "Data Center Operations Manager",
    datePosted: "9 days ago",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$28 - $42/hour",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/sLz3csZQztj77t6MNtZ_afOZHItchRamZyqP-CsgrWI/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/ZmluZXByaW50YXJ0/LmNvbS9pbWFnZXMv/YmxvZy9hbWF6b24t/bG9nby9hbWF6b25f/bG9nb19oaXN0b3J5/XzUuanBn",
    companyName: "Amazon",
    jobTitle: "DCEO Facility Manager",
    datePosted: "9 days ago",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$25 - $40/hour",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/sLz3csZQztj77t6MNtZ_afOZHItchRamZyqP-CsgrWI/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/ZmluZXByaW50YXJ0/LmNvbS9pbWFnZXMv/YmxvZy9hbWF6b24t/bG9nby9hbWF6b25f/bG9nb19oaXN0b3J5/XzUuanBn",
    companyName: "Amazon",
    jobTitle: "Team Lead - Transportation",
    datePosted: "3 days ago",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$15 - $24/hour",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/sLz3csZQztj77t6MNtZ_afOZHItchRamZyqP-CsgrWI/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/ZmluZXByaW50YXJ0/LmNvbS9pbWFnZXMv/YmxvZy9hbWF6b24t/bG9nby9hbWF6b25f/bG9nb19oaXN0b3J5/XzUuanBn",
    companyName: "Amazon",
    jobTitle: "Data Center Security Intern",
    datePosted: "5 days ago",
    tag1: "Internship",
    tag2: "Junior Level",
    pay: "$8 - $15/hour",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/zPIFOKb8jRxNbX9fmwqA1ZVo42Frnk6fpZ6ArP7iy5k/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzL2NkLzc3/L2UwL2NkNzdlMDRk/OWZlMWE0YWM2NmEy/NjY5M2QwNWUwMmM0/LmpwZw",
    companyName: "Microsoft",
    jobTitle: "Senior Account Executive",
    datePosted: "2 days ago",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$35 - $55/hour",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/sLz3csZQztj77t6MNtZ_afOZHItchRamZyqP-CsgrWI/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/ZmluZXByaW50YXJ0/LmNvbS9pbWFnZXMv/YmxvZy9hbWF6b24t/bG9nby9hbWF6b25f/bG9nb19oaXN0b3J5/XzUuanBn",
    companyName: "Amazon",
    jobTitle: "Associate - ML Data Operations",
    datePosted: "1 day ago",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$10 - $18/hour",
    location: "Mumbai, India"
  }
];

console.log(jobOpenings);
  return(
    <div className='parent'>
      {jobOpenings.map(function(el){
        return <Card company= {el.companyName} post={el.jobTitle} tag1={el.tag1} tag2={el.tag2} pay={el.pay} logo={el.brandLogo} location={el.location} date={el.datePosted} />
      })}
    </div>
  )
    
  
}

export default App