export interface Member {
  id: string;
  name: string;
  role: string;
  status: 'online' | 'busy' | 'away' | 'offline';
  email: string;
  tasksCompleted: number;
  totalTasks: number;
  performance: number;
  currentTask: string;
  skills: string[];
}

export interface Team {
  id: string;
  name: string;
  icon: string;
  gradient: string;
  lead: string;
  progress: number;
  sprint: string;
  nextDeadline: string;
  focus: string;
  members: Member[];
}

export interface Project {
  id: string;
  name: string;
  icon: string;
  gradient: string;
  status: 'In Progress' | 'Completed' | 'Planning' | 'On Hold';
  progress: number;
  budget: string;
  spent: string;
  deadline: string;
  manager: string;
  description: string;
  teams: Team[];
}

export interface Company {
  id: string;
  name: string;
  icon: string;
  gradient: string;
  accentColor: string;
  industry: string;
  revenue: string;
  employees: number;
  growth: string;
  description: string;
  hq: string;
  projects: Project[];
}

export interface CEOData {
  name: string;
  title: string;
  totalRevenue: string;
  totalEmployees: number;
  totalProjects: number;
  totalTeams: number;
  meetings: { time: string; title: string; with: string }[];
  pendingApprovals: number;
}

export interface CRMData {
  ceo: CEOData;
  companies: Company[];
}

export const crmData: CRMData = {
  ceo: {
    name: "Alexandra Chen",
    title: "Chief Executive Officer",
    totalRevenue: "$48.2M",
    totalEmployees: 847,
    totalProjects: 9,
    totalTeams: 18,
    meetings: [
      { time: "2:00 PM", title: "Board Review", with: "Board of Directors" },
      { time: "3:30 PM", title: "Q4 Strategy", with: "VPs & Directors" },
      { time: "5:00 PM", title: "Investor Call", with: "Goldman Sachs" },
    ],
    pendingApprovals: 7,
  },
  companies: [
    {
      id: "nextech",
      name: "NexTech Solutions",
      icon: "🚀",
      gradient: "linear-gradient(135deg, #4F46E5 0%, #7C3AED 50%, #6D28D9 100%)",
      accentColor: "#7C3AED",
      industry: "Technology & AI",
      revenue: "$22.4M",
      employees: 384,
      growth: "+18.2%",
      description: "AI-powered enterprise solutions & cloud infrastructure",
      hq: "San Francisco, CA",
      projects: [
        {
          id: "ai-platform",
          name: "AI Analytics Platform",
          icon: "🧠",
          gradient: "linear-gradient(135deg, #7C3AED 0%, #9333EA 100%)",
          status: "In Progress",
          progress: 72,
          budget: "$2.4M",
          spent: "$1.7M",
          deadline: "Mar 2025",
          manager: "Sarah Kim",
          description: "Next-gen AI analytics for enterprise data insights",
          teams: [
            {
              id: "core-ml",
              name: "Core ML Team",
              icon: "⚡",
              gradient: "linear-gradient(135deg, #F59E0B 0%, #EA580C 100%)",
              lead: "Dr. James Liu",
              progress: 78,
              sprint: "Sprint 14",
              nextDeadline: "Jan 28",
              focus: "Model optimization & inference pipeline",
              members: [
                { id: "james-liu", name: "Dr. James Liu", role: "ML Lead", status: "online", email: "james@nextech.com", tasksCompleted: 34, totalTasks: 40, performance: 95, currentTask: "Transformer model fine-tuning", skills: ["PyTorch", "TensorFlow", "MLOps"] },
                { id: "priya-sharma", name: "Priya Sharma", role: "Senior ML Engineer", status: "online", email: "priya@nextech.com", tasksCompleted: 28, totalTasks: 35, performance: 88, currentTask: "Feature extraction pipeline", skills: ["Python", "Spark", "Deep Learning"] },
                { id: "alex-morrison", name: "Alex Morrison", role: "ML Engineer", status: "busy", email: "alex.m@nextech.com", tasksCompleted: 22, totalTasks: 30, performance: 82, currentTask: "A/B testing framework", skills: ["Python", "AWS", "Docker"] },
              ],
            },
            {
              id: "data-pipeline",
              name: "Data Pipeline Team",
              icon: "🔧",
              gradient: "linear-gradient(135deg, #06B6D4 0%, #2563EB 100%)",
              lead: "Mike Johnson",
              progress: 65,
              sprint: "Sprint 12",
              nextDeadline: "Feb 2",
              focus: "Real-time data streaming & ETL optimization",
              members: [
                { id: "mike-johnson", name: "Mike Johnson", role: "Tech Lead", status: "online", email: "mike@nextech.com", tasksCompleted: 30, totalTasks: 38, performance: 91, currentTask: "Kafka cluster optimization", skills: ["Kafka", "Spark", "Airflow"] },
                { id: "emily-zhang", name: "Emily Zhang", role: "Senior Engineer", status: "away", email: "emily@nextech.com", tasksCompleted: 25, totalTasks: 32, performance: 85, currentTask: "Data lake migration", skills: ["AWS", "Python", "Terraform"] },
                { id: "carlos-gomez", name: "Carlos Gomez", role: "Data Engineer", status: "online", email: "carlos@nextech.com", tasksCompleted: 20, totalTasks: 28, performance: 79, currentTask: "Schema validation system", skills: ["SQL", "dbt", "Python"] },
              ],
            },
          ],
        },
        {
          id: "mobile-suite",
          name: "Mobile App Suite",
          icon: "📱",
          gradient: "linear-gradient(135deg, #EC4899 0%, #F43F5E 100%)",
          status: "In Progress",
          progress: 58,
          budget: "$1.8M",
          spent: "$1.1M",
          deadline: "Apr 2025",
          manager: "Tom Richards",
          description: "Cross-platform enterprise mobile applications",
          teams: [
            {
              id: "ios-team",
              name: "iOS Team",
              icon: "🍎",
              gradient: "linear-gradient(135deg, #3B82F6 0%, #1D4ED8 100%)",
              lead: "Lisa Park",
              progress: 62,
              sprint: "Sprint 8",
              nextDeadline: "Feb 5",
              focus: "SwiftUI migration & performance tuning",
              members: [
                { id: "lisa-park", name: "Lisa Park", role: "iOS Lead", status: "online", email: "lisa@nextech.com", tasksCompleted: 18, totalTasks: 25, performance: 90, currentTask: "SwiftUI navigation refactor", skills: ["Swift", "SwiftUI", "CoreData"] },
                { id: "kevin-obrien", name: "Kevin O'Brien", role: "Senior iOS Dev", status: "busy", email: "kevin@nextech.com", tasksCompleted: 14, totalTasks: 22, performance: 84, currentTask: "Push notification system", skills: ["Swift", "Objective-C", "Firebase"] },
                { id: "aisha-patel", name: "Aisha Patel", role: "iOS Developer", status: "online", email: "aisha@nextech.com", tasksCompleted: 12, totalTasks: 20, performance: 78, currentTask: "Offline sync module", skills: ["Swift", "Realm", "REST APIs"] },
              ],
            },
            {
              id: "android-team",
              name: "Android Team",
              icon: "🤖",
              gradient: "linear-gradient(135deg, #10B981 0%, #059669 100%)",
              lead: "Tom Nakamura",
              progress: 54,
              sprint: "Sprint 7",
              nextDeadline: "Feb 8",
              focus: "Jetpack Compose migration",
              members: [
                { id: "tom-nakamura", name: "Tom Nakamura", role: "Android Lead", status: "online", email: "tom.n@nextech.com", tasksCompleted: 16, totalTasks: 24, performance: 87, currentTask: "Compose navigation architecture", skills: ["Kotlin", "Compose", "Room"] },
                { id: "sophie-mueller", name: "Sophie Mueller", role: "Android Dev", status: "away", email: "sophie@nextech.com", tasksCompleted: 10, totalTasks: 18, performance: 80, currentTask: "Material You theming", skills: ["Kotlin", "XML", "Gradle"] },
                { id: "ryan-kim", name: "Ryan Kim", role: "Android Dev", status: "online", email: "ryan.k@nextech.com", tasksCompleted: 8, totalTasks: 16, performance: 75, currentTask: "Camera integration module", skills: ["Kotlin", "CameraX", "ML Kit"] },
              ],
            },
          ],
        },
        {
          id: "cloud-infra",
          name: "Cloud Infrastructure",
          icon: "☁️",
          gradient: "linear-gradient(135deg, #0EA5E9 0%, #0284C7 100%)",
          status: "In Progress",
          progress: 85,
          budget: "$3.1M",
          spent: "$2.6M",
          deadline: "Feb 2025",
          manager: "Diana Wells",
          description: "Enterprise cloud migration & infrastructure modernization",
          teams: [
            {
              id: "devops-team",
              name: "DevOps Team",
              icon: "🛠️",
              gradient: "linear-gradient(135deg, #8B5CF6 0%, #6D28D9 100%)",
              lead: "Jake Wilson",
              progress: 88,
              sprint: "Sprint 16",
              nextDeadline: "Jan 25",
              focus: "Kubernetes cluster autoscaling & CI/CD pipeline",
              members: [
                { id: "jake-wilson", name: "Jake Wilson", role: "DevOps Lead", status: "online", email: "jake@nextech.com", tasksCompleted: 38, totalTasks: 42, performance: 94, currentTask: "K8s HPA configuration", skills: ["Kubernetes", "Terraform", "AWS"] },
                { id: "fatima-rashid", name: "Fatima Al-Rashid", role: "SRE", status: "online", email: "fatima@nextech.com", tasksCompleted: 30, totalTasks: 35, performance: 89, currentTask: "Monitoring dashboard", skills: ["Prometheus", "Grafana", "Python"] },
                { id: "ben-cooper", name: "Ben Cooper", role: "Cloud Engineer", status: "busy", email: "ben@nextech.com", tasksCompleted: 24, totalTasks: 30, performance: 83, currentTask: "Cost optimization", skills: ["AWS", "GCP", "Terraform"] },
              ],
            },
            {
              id: "security-team",
              name: "Security Team",
              icon: "🔒",
              gradient: "linear-gradient(135deg, #EF4444 0%, #DC2626 100%)",
              lead: "Diana Chen",
              progress: 82,
              sprint: "Sprint 15",
              nextDeadline: "Jan 30",
              focus: "Zero-trust architecture & compliance audit",
              members: [
                { id: "diana-chen", name: "Diana Chen", role: "Security Lead", status: "online", email: "diana.c@nextech.com", tasksCompleted: 26, totalTasks: 30, performance: 92, currentTask: "Zero-trust policy implementation", skills: ["CyberSec", "IAM", "SIEM"] },
                { id: "oscar-nguyen", name: "Oscar Nguyen", role: "Security Engineer", status: "online", email: "oscar@nextech.com", tasksCompleted: 20, totalTasks: 25, performance: 86, currentTask: "Penetration testing", skills: ["Pentesting", "OWASP", "Burp Suite"] },
                { id: "rachel-stone", name: "Rachel Stone", role: "Compliance Analyst", status: "away", email: "rachel@nextech.com", tasksCompleted: 18, totalTasks: 22, performance: 88, currentTask: "SOC 2 audit preparation", skills: ["SOC 2", "GDPR", "HIPAA"] },
              ],
            },
          ],
        },
      ],
    },
    {
      id: "greenleaf",
      name: "GreenLeaf Industries",
      icon: "🌿",
      gradient: "linear-gradient(135deg, #059669 0%, #0D9488 50%, #14B8A6 100%)",
      accentColor: "#0D9488",
      industry: "Sustainability & CleanTech",
      revenue: "$14.8M",
      employees: 267,
      growth: "+24.5%",
      description: "Sustainable technology solutions for a greener future",
      hq: "Portland, OR",
      projects: [
        {
          id: "solar-grid",
          name: "Solar Grid Network",
          icon: "☀️",
          gradient: "linear-gradient(135deg, #F59E0B 0%, #D97706 100%)",
          status: "In Progress",
          progress: 64,
          budget: "$4.2M",
          spent: "$2.7M",
          deadline: "Jun 2025",
          manager: "Elena Vasquez",
          description: "Distributed solar energy grid management platform",
          teams: [
            {
              id: "hardware-team",
              name: "Hardware Team",
              icon: "🔌",
              gradient: "linear-gradient(135deg, #F97316 0%, #EA580C 100%)",
              lead: "Marcus Green",
              progress: 60,
              sprint: "Sprint 10",
              nextDeadline: "Feb 12",
              focus: "Solar panel IoT sensor integration",
              members: [
                { id: "marcus-green", name: "Marcus Green", role: "Hardware Lead", status: "online", email: "marcus@greenleaf.com", tasksCompleted: 22, totalTasks: 32, performance: 86, currentTask: "IoT gateway prototype v3", skills: ["PCB Design", "IoT", "Embedded C"] },
                { id: "hannah-fischer", name: "Hannah Fischer", role: "Electrical Engineer", status: "busy", email: "hannah@greenleaf.com", tasksCompleted: 18, totalTasks: 28, performance: 82, currentTask: "Power converter optimization", skills: ["Circuit Design", "MATLAB", "Arduino"] },
                { id: "david-okafor", name: "David Okafor", role: "IoT Specialist", status: "online", email: "david@greenleaf.com", tasksCompleted: 14, totalTasks: 22, performance: 78, currentTask: "LoRaWAN network setup", skills: ["LoRa", "MQTT", "Python"] },
              ],
            },
            {
              id: "solar-software",
              name: "Software Team",
              icon: "💻",
              gradient: "linear-gradient(135deg, #6366F1 0%, #4F46E5 100%)",
              lead: "Yuki Tanaka",
              progress: 68,
              sprint: "Sprint 11",
              nextDeadline: "Feb 6",
              focus: "Grid monitoring dashboard & predictive analytics",
              members: [
                { id: "yuki-tanaka", name: "Yuki Tanaka", role: "Tech Lead", status: "online", email: "yuki@greenleaf.com", tasksCompleted: 24, totalTasks: 30, performance: 90, currentTask: "Real-time grid visualization", skills: ["React", "D3.js", "Node.js"] },
                { id: "laura-martinez", name: "Laura Martinez", role: "Full Stack Dev", status: "online", email: "laura@greenleaf.com", tasksCompleted: 20, totalTasks: 28, performance: 85, currentTask: "Weather API integration", skills: ["TypeScript", "GraphQL", "PostgreSQL"] },
                { id: "sam-patel", name: "Sam Patel", role: "Frontend Dev", status: "away", email: "sam@greenleaf.com", tasksCompleted: 16, totalTasks: 24, performance: 80, currentTask: "Mobile responsive dashboard", skills: ["React", "Tailwind", "Charts.js"] },
              ],
            },
          ],
        },
        {
          id: "water-purify",
          name: "Water Purification System",
          icon: "💧",
          gradient: "linear-gradient(135deg, #0EA5E9 0%, #0284C7 100%)",
          status: "Planning",
          progress: 41,
          budget: "$5.8M",
          spent: "$2.4M",
          deadline: "Sep 2025",
          manager: "Dr. Robert Kim",
          description: "AI-driven water treatment and purification technology",
          teams: [
            {
              id: "research-team",
              name: "Research Team",
              icon: "🔬",
              gradient: "linear-gradient(135deg, #8B5CF6 0%, #7C3AED 100%)",
              lead: "Dr. Maya Singh",
              progress: 45,
              sprint: "Phase 3",
              nextDeadline: "Mar 1",
              focus: "Membrane filtration nanotechnology research",
              members: [
                { id: "maya-singh", name: "Dr. Maya Singh", role: "Research Lead", status: "online", email: "maya@greenleaf.com", tasksCompleted: 15, totalTasks: 30, performance: 93, currentTask: "Nano-filtration membrane synthesis", skills: ["Chemistry", "Nanotechnology", "R&D"] },
                { id: "oliver-brown", name: "Oliver Brown", role: "Research Scientist", status: "busy", email: "oliver@greenleaf.com", tasksCompleted: 12, totalTasks: 25, performance: 87, currentTask: "Water quality sensor calibration", skills: ["Spectroscopy", "Lab Analysis", "Python"] },
                { id: "zara-ahmed", name: "Zara Ahmed", role: "Lab Technician", status: "online", email: "zara@greenleaf.com", tasksCompleted: 20, totalTasks: 28, performance: 82, currentTask: "Batch testing protocol execution", skills: ["Lab Equipment", "Data Entry", "QC"] },
              ],
            },
            {
              id: "engineering-team",
              name: "Engineering Team",
              icon: "⚙️",
              gradient: "linear-gradient(135deg, #14B8A6 0%, #0D9488 100%)",
              lead: "Chris Taylor",
              progress: 38,
              sprint: "Phase 2",
              nextDeadline: "Mar 15",
              focus: "Modular purification unit design & prototyping",
              members: [
                { id: "chris-taylor", name: "Chris Taylor", role: "Engineering Lead", status: "online", email: "chris@greenleaf.com", tasksCompleted: 14, totalTasks: 32, performance: 88, currentTask: "Modular unit CAD design", skills: ["CAD", "SolidWorks", "Fluid Dynamics"] },
                { id: "amelia-wong", name: "Amelia Wong", role: "Mechanical Engineer", status: "online", email: "amelia@greenleaf.com", tasksCompleted: 10, totalTasks: 26, performance: 84, currentTask: "Pump system integration", skills: ["Mechanical", "3D Printing", "FEA"] },
                { id: "jordan-lee", name: "Jordan Lee", role: "Systems Engineer", status: "away", email: "jordan@greenleaf.com", tasksCompleted: 8, totalTasks: 20, performance: 76, currentTask: "PLC automation programming", skills: ["PLC", "SCADA", "Industrial IoT"] },
              ],
            },
          ],
        },
        {
          id: "carbon-tracker",
          name: "Carbon Tracker",
          icon: "🌍",
          gradient: "linear-gradient(135deg, #22C55E 0%, #16A34A 100%)",
          status: "Completed",
          progress: 94,
          budget: "$1.2M",
          spent: "$1.1M",
          deadline: "Jan 2025",
          manager: "Sophia Adams",
          description: "Enterprise carbon footprint tracking & reporting platform",
          teams: [
            {
              id: "analytics-team",
              name: "Analytics Team",
              icon: "📊",
              gradient: "linear-gradient(135deg, #3B82F6 0%, #2563EB 100%)",
              lead: "Kai Nakamura",
              progress: 96,
              sprint: "Sprint 20",
              nextDeadline: "Jan 22",
              focus: "Final analytics dashboard & executive reporting",
              members: [
                { id: "kai-nakamura", name: "Kai Nakamura", role: "Analytics Lead", status: "online", email: "kai@greenleaf.com", tasksCompleted: 38, totalTasks: 40, performance: 96, currentTask: "Executive summary automation", skills: ["Python", "Tableau", "SQL"] },
                { id: "elena-rossi", name: "Elena Rossi", role: "Data Analyst", status: "online", email: "elena@greenleaf.com", tasksCompleted: 32, totalTasks: 34, performance: 94, currentTask: "Carbon offset calculations", skills: ["Excel", "Power BI", "R"] },
                { id: "marcus-phillips", name: "Marcus Phillips", role: "Backend Dev", status: "busy", email: "marcus.p@greenleaf.com", tasksCompleted: 28, totalTasks: 30, performance: 91, currentTask: "API documentation", skills: ["Node.js", "MongoDB", "REST"] },
              ],
            },
            {
              id: "integration-team",
              name: "Integration Team",
              icon: "🔗",
              gradient: "linear-gradient(135deg, #EC4899 0%, #DB2777 100%)",
              lead: "Natalie Brooks",
              progress: 92,
              sprint: "Sprint 19",
              nextDeadline: "Jan 24",
              focus: "Third-party ERP integration & data sync",
              members: [
                { id: "natalie-brooks", name: "Natalie Brooks", role: "Integration Lead", status: "online", email: "natalie@greenleaf.com", tasksCompleted: 30, totalTasks: 32, performance: 93, currentTask: "SAP connector finalization", skills: ["SAP", "REST APIs", "ETL"] },
                { id: "diego-herrera", name: "Diego Herrera", role: "Integration Dev", status: "online", email: "diego@greenleaf.com", tasksCompleted: 26, totalTasks: 28, performance: 89, currentTask: "Salesforce webhook setup", skills: ["Salesforce", "Zapier", "Python"] },
                { id: "fiona-oconnor", name: "Fiona O'Connor", role: "QA Engineer", status: "away", email: "fiona@greenleaf.com", tasksCompleted: 34, totalTasks: 36, performance: 95, currentTask: "Integration test suite", skills: ["Selenium", "Cypress", "Jest"] },
              ],
            },
          ],
        },
      ],
    },
    {
      id: "financeflow",
      name: "FinanceFlow Inc",
      icon: "💰",
      gradient: "linear-gradient(135deg, #F59E0B 0%, #EA580C 50%, #DC2626 100%)",
      accentColor: "#EA580C",
      industry: "FinTech & Banking",
      revenue: "$11.0M",
      employees: 196,
      growth: "+31.7%",
      description: "Next-generation financial technology & payment solutions",
      hq: "New York, NY",
      projects: [
        {
          id: "payment-gateway",
          name: "Payment Gateway 2.0",
          icon: "💳",
          gradient: "linear-gradient(135deg, #EF4444 0%, #DC2626 100%)",
          status: "In Progress",
          progress: 76,
          budget: "$2.8M",
          spent: "$2.1M",
          deadline: "Mar 2025",
          manager: "Jennifer Walsh",
          description: "High-throughput payment processing with multi-currency support",
          teams: [
            {
              id: "backend-payments",
              name: "Backend Team",
              icon: "🖥️",
              gradient: "linear-gradient(135deg, #7C3AED 0%, #6D28D9 100%)",
              lead: "Robert Chang",
              progress: 80,
              sprint: "Sprint 18",
              nextDeadline: "Jan 26",
              focus: "Payment processing engine & transaction queue",
              members: [
                { id: "robert-chang", name: "Robert Chang", role: "Backend Lead", status: "online", email: "robert@financeflow.com", tasksCompleted: 32, totalTasks: 38, performance: 92, currentTask: "Transaction queue optimization", skills: ["Java", "Spring Boot", "Redis"] },
                { id: "maria-santos", name: "Maria Santos", role: "Senior Dev", status: "online", email: "maria@financeflow.com", tasksCompleted: 26, totalTasks: 32, performance: 88, currentTask: "Multi-currency conversion engine", skills: ["Java", "PostgreSQL", "Microservices"] },
                { id: "derek-williams", name: "Derek Williams", role: "Backend Dev", status: "busy", email: "derek@financeflow.com", tasksCompleted: 20, totalTasks: 28, performance: 82, currentTask: "Webhook notification system", skills: ["Node.js", "RabbitMQ", "Docker"] },
              ],
            },
            {
              id: "frontend-payments",
              name: "Frontend Team",
              icon: "🎨",
              gradient: "linear-gradient(135deg, #06B6D4 0%, #0891B2 100%)",
              lead: "Jasmine Lee",
              progress: 72,
              sprint: "Sprint 16",
              nextDeadline: "Feb 1",
              focus: "Checkout UX redesign & accessibility compliance",
              members: [
                { id: "jasmine-lee", name: "Jasmine Lee", role: "Frontend Lead", status: "online", email: "jasmine@financeflow.com", tasksCompleted: 22, totalTasks: 28, performance: 90, currentTask: "Checkout flow redesign", skills: ["React", "TypeScript", "Figma"] },
                { id: "tyler-brooks", name: "Tyler Brooks", role: "UI Developer", status: "online", email: "tyler@financeflow.com", tasksCompleted: 18, totalTasks: 24, performance: 85, currentTask: "Payment form components", skills: ["React", "CSS", "Storybook"] },
                { id: "ananya-desai", name: "Ananya Desai", role: "UX Designer", status: "away", email: "ananya@financeflow.com", tasksCompleted: 16, totalTasks: 20, performance: 88, currentTask: "Accessibility audit & fixes", skills: ["Figma", "Adobe XD", "WCAG"] },
              ],
            },
          ],
        },
        {
          id: "risk-analytics",
          name: "Risk Analytics Engine",
          icon: "📈",
          gradient: "linear-gradient(135deg, #8B5CF6 0%, #7C3AED 100%)",
          status: "In Progress",
          progress: 52,
          budget: "$3.5M",
          spent: "$1.8M",
          deadline: "Jul 2025",
          manager: "Dr. Steven Park",
          description: "Real-time fraud detection & risk assessment platform",
          teams: [
            {
              id: "quant-team",
              name: "Quant Team",
              icon: "🧮",
              gradient: "linear-gradient(135deg, #F59E0B 0%, #D97706 100%)",
              lead: "Dr. Victor Petrov",
              progress: 55,
              sprint: "Sprint 9",
              nextDeadline: "Feb 10",
              focus: "Risk scoring models & real-time fraud detection algorithms",
              members: [
                { id: "victor-petrov", name: "Dr. Victor Petrov", role: "Quant Lead", status: "online", email: "victor@financeflow.com", tasksCompleted: 18, totalTasks: 30, performance: 94, currentTask: "Bayesian risk model v2", skills: ["Quant Finance", "Python", "Statistics"] },
                { id: "claire-dubois", name: "Claire Dubois", role: "Quant Analyst", status: "busy", email: "claire@financeflow.com", tasksCompleted: 14, totalTasks: 26, performance: 87, currentTask: "Fraud pattern classification", skills: ["R", "MATLAB", "SQL"] },
                { id: "arjun-mehta", name: "Arjun Mehta", role: "Data Scientist", status: "online", email: "arjun@financeflow.com", tasksCompleted: 12, totalTasks: 24, performance: 83, currentTask: "Feature engineering pipeline", skills: ["Python", "Scikit-learn", "PySpark"] },
              ],
            },
            {
              id: "ml-finance",
              name: "ML Team",
              icon: "🤖",
              gradient: "linear-gradient(135deg, #10B981 0%, #059669 100%)",
              lead: "Linda Wu",
              progress: 48,
              sprint: "Sprint 8",
              nextDeadline: "Feb 14",
              focus: "Deep learning models for anomaly detection",
              members: [
                { id: "linda-wu", name: "Linda Wu", role: "ML Lead", status: "online", email: "linda@financeflow.com", tasksCompleted: 16, totalTasks: 30, performance: 91, currentTask: "Anomaly detection neural network", skills: ["PyTorch", "TensorFlow", "CUDA"] },
                { id: "nathan-garcia", name: "Nathan Garcia", role: "ML Engineer", status: "online", email: "nathan@financeflow.com", tasksCompleted: 12, totalTasks: 26, performance: 84, currentTask: "Model serving infrastructure", skills: ["Docker", "FastAPI", "MLflow"] },
                { id: "sonia-kapoor", name: "Sonia Kapoor", role: "Data Engineer", status: "busy", email: "sonia@financeflow.com", tasksCompleted: 10, totalTasks: 22, performance: 80, currentTask: "Training data pipeline", skills: ["Spark", "Airflow", "S3"] },
              ],
            },
          ],
        },
        {
          id: "digital-wallet",
          name: "Digital Wallet",
          icon: "👛",
          gradient: "linear-gradient(135deg, #F43F5E 0%, #E11D48 100%)",
          status: "Planning",
          progress: 33,
          budget: "$1.9M",
          spent: "$0.6M",
          deadline: "Oct 2025",
          manager: "Amanda Foster",
          description: "Consumer digital wallet with crypto & fiat support",
          teams: [
            {
              id: "mobile-wallet",
              name: "Mobile Team",
              icon: "📲",
              gradient: "linear-gradient(135deg, #3B82F6 0%, #1D4ED8 100%)",
              lead: "Andre Jackson",
              progress: 35,
              sprint: "Sprint 5",
              nextDeadline: "Feb 20",
              focus: "Wallet UI/UX & biometric authentication",
              members: [
                { id: "andre-jackson", name: "Andre Jackson", role: "Mobile Lead", status: "online", email: "andre@financeflow.com", tasksCompleted: 10, totalTasks: 28, performance: 86, currentTask: "Biometric auth integration", skills: ["React Native", "Swift", "Kotlin"] },
                { id: "mia-svensson", name: "Mia Svensson", role: "Mobile Dev", status: "online", email: "mia@financeflow.com", tasksCompleted: 8, totalTasks: 22, performance: 81, currentTask: "Wallet balance UI", skills: ["React Native", "TypeScript", "Jest"] },
                { id: "raj-patel", name: "Raj Patel", role: "Mobile Dev", status: "away", email: "raj@financeflow.com", tasksCompleted: 6, totalTasks: 20, performance: 77, currentTask: "QR code scanner module", skills: ["Flutter", "Dart", "Firebase"] },
              ],
            },
            {
              id: "security-wallet",
              name: "Security Team",
              icon: "🔐",
              gradient: "linear-gradient(135deg, #EF4444 0%, #B91C1C 100%)",
              lead: "Patricia Kim",
              progress: 30,
              sprint: "Sprint 4",
              nextDeadline: "Feb 25",
              focus: "Encryption protocols & compliance framework",
              members: [
                { id: "patricia-kim", name: "Patricia Kim", role: "Security Lead", status: "online", email: "patricia@financeflow.com", tasksCompleted: 8, totalTasks: 24, performance: 90, currentTask: "E2E encryption implementation", skills: ["Cryptography", "PKI", "OWASP"] },
                { id: "george-abbas", name: "George Abbas", role: "Security Engineer", status: "busy", email: "george@financeflow.com", tasksCompleted: 6, totalTasks: 20, performance: 85, currentTask: "PCI DSS compliance audit", skills: ["PCI DSS", "ISO 27001", "Pentesting"] },
                { id: "helen-zhang", name: "Helen Zhang", role: "Compliance Analyst", status: "online", email: "helen@financeflow.com", tasksCompleted: 10, totalTasks: 18, performance: 88, currentTask: "Regulatory documentation", skills: ["KYC/AML", "Legal", "Documentation"] },
              ],
            },
          ],
        },
      ],
    },
  ],
};
