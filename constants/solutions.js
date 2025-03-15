import {
  FaWindows,
  FaDatabase,
  FaCloud,
  FaCode,
  FaRobot,
} from 'react-icons/fa';

export const solutionsData = [
  {
    icon: <FaWindows />,
    title: 'Microsoft Dynamics 365',
    description:
      'Streamline your business processes with tailored ERP and CRM solutions. From Sales to Operations, we have you covered.',
    link: '/solutions/dynamics',
  },
  {
    icon: <FaDatabase />,
    title: 'SQL Server Administration',
    description:
      'Enhance data management with high-performance database solutions. Expert database design, tuning, and security services.',
    link: '/solutions/sql-server',
  },
  {
    icon: <FaCloud />,
    title: 'Azure Cloud Solutions',
    description:
      'Leverage the power of cloud computing for scalability and efficiency. Migration, DevOps, and AI/ML on Azure.',
    link: '/solutions/azure',
  },
  {
    icon: <FaCode />,
    title: 'Custom Software Development',
    description:
      'From concept to deployment, we build custom software solutions that align with your business objectives.',
    link: '/solutions/custom-development',
  },
  {
    icon: <FaRobot />,
    title: 'AI & ML Solutions',
    description:
      'Gain data-driven insights and automate business processes with our artificial intelligence and machine learning expertise.',
    link: '/solutions/ai-ml',
  },
];
